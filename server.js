const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = __dirname;

function loadEnv() {
  const envPath = path.join(ROOT_DIR, ".env");
  const env = {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",
    GEMINI_MODEL: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    PORT: process.env.PORT || "8000"
  };

  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, "utf-8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const value = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
        env[key] = value;
      }
    }
  }

  return env;
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 5 * 1024 * 1024) {
        reject(new Error("Request payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function getCorsHeaders(req) {
  const origin = req && req.headers ? req.headers.origin : "";
  const allowed = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin || "");
  const headers = {
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  };
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Vary"] = "Origin";
  }
  return headers;
}

function sendJson(res, statusCode, data, req) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    ...getCorsHeaders(req)
  });
  res.end(JSON.stringify(data));
}

async function callGemini(apiKey, requestedModel, prompt, systemInstruction = "") {
  const preferred =
    !requestedModel || requestedModel.includes("1.5") || requestedModel.includes("2.0")
      ? "gemini-3.8-flash"
      : requestedModel;

  const candidateModels = Array.from(
    new Set([
      preferred,
      "gemini-3.8-flash",
      "gemini-flash-latest",
      "gemini-3.7-flash",
      "gemini-3.6-flash",
      "gemini-3.5-flash-lite"
    ])
  );

  let lastError = null;

  for (const model of candidateModels) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const bodyPayload = {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json"
        }
      };

      if (systemInstruction) {
        bodyPayload.systemInstruction = {
          parts: [{ text: systemInstruction }]
        };
      }

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload),
        signal: controller.signal
      });

      if (!response.ok) {
        let errMessage = `HTTP ${response.status} ${response.statusText}`;
        try {
          const errData = await response.json();
          if (errData?.error?.message) errMessage = errData.error.message;
        } catch (_) {}
        throw new Error(`[Model ${model}] ${errMessage}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error(`[Model ${model}] Empty response received.`);

      const cleaned = text.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      console.log(`[PrepMate Server] Gemini call succeeded using model: ${model}`);
      return JSON.parse(cleaned);
    } catch (err) {
      const reason = err?.name === "AbortError" ? `[Model ${model}] Request timed out after 12s` : err.message;
      lastError = err?.name === "AbortError" ? new Error(reason) : err;
      console.warn(`Attempt with ${model} failed: ${reason}. Trying next candidate model...`);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  throw lastError || new Error("All Gemini models failed.");
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, getCorsHeaders(req));
    return res.end();
  }

  const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = reqUrl.pathname;

  // Backend API status
  if (pathname === "/api/status" && req.method === "GET") {
    const env = loadEnv();
    const hasKey = Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim());
    return sendJson(res, 200, {
      active: hasKey,
      model: env.GEMINI_MODEL || "gemini-3.8-flash"
    }, req);
  }

  // Backend API: Skill & Scenario Question Generation
  if (pathname === "/api/analyze-skills" && req.method === "POST") {
    const env = loadEnv();
    const apiKey = (env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return sendJson(res, 200, {
        fallback: true,
        message: "No GEMINI_API_KEY found in .env. Using built-in deterministic engine."
      }, req);
    }

    try {
      const body = await readRequestBody(req);
      const jd = body.jd || "";
      const resume = body.resume || "";

      const prompt = `You are PrepMate AI, an expert technical recruiter and skill assessment architect.
Analyze the following Job Description and Candidate Resume to identify the 4 to 6 most critical technical and professional competencies required by this role.

Job Description:
"""
${jd}
"""

Candidate Resume:
"""
${resume}
"""

Instructions:
1. Extract 4 to 6 specific skills required for this job.
2. For each skill:
   - "id": a concise unique snake_case identifier (e.g. "python_data", "rag_serving").
   - "label": clean human-readable name.
   - "category": one of ["AI", "Programming", "Data", "Infrastructure", "Product", "Professional"].
   - "resumeEvidence": a 1-sentence assessment summarizing what the candidate's resume shows or lacks regarding this specific skill.
   - "resumeScore": a realistic score from 1.0 to 5.0 based strictly on resume evidence (1.0 = not found, 3.0 = mentioned coursework/projects, 4.5+ = demonstrated production impact).
   - "question": a practical, applied scenario question.
     CRITICAL: Specifically compare or connect what the candidate actually built or learned in their resume with the real challenges required in the Job Description. Ask how they would solve a realistic scenario, make architectural trade-offs, or handle edge cases.
   - "sampleAnswer": a realistic 2-3 sentence candidate answer directly addressing this specific question at the candidate's current resume level (used for demo walkthroughs).
   - "adjacent": array of 2-3 adjacent skills (e.g. ["Vector Databases", "Prompt Evaluation"]).
   - "resources": array of 2-3 learning resources, each formatted as [title, provider_name, duration_hours, url, "Free" | "Paid optional"].
3. Provide a role title and a 2-sentence candidate match summary.

Return ONLY a JSON object matching this schema:
{
  "roleTitle": "Role Title",
  "matchSummary": "2-sentence overview of candidate fit against the role",
  "skills": [
    {
      "id": "...",
      "label": "...",
      "category": "...",
      "resumeScore": 3.2,
      "resumeEvidence": "...",
      "question": "...",
      "sampleAnswer": "...",
      "adjacent": ["...", "..."],
      "resources": [
        ["Title", "Source", "X-Y hours", "https://...", "Free"]
      ]
    }
  ]
}`;

      console.log(`[PrepMate Server] Analyzing JD and Resume with Gemini (${env.GEMINI_MODEL || "gemini-3.8-flash"})...`);
      const aiData = await callGemini(
        apiKey,
        env.GEMINI_MODEL || "gemini-3.8-flash",
        prompt,
        "You are an expert technical interviewer outputting valid structured JSON."
      );
      console.log(`[PrepMate Server] Skills generated successfully: ${aiData?.skills?.length || 0} skills.`);

      return sendJson(res, 200, {
        success: true,
        fallback: false,
        data: aiData
      }, req);
    } catch (err) {
      console.error("Gemini API Error in /api/analyze-skills:", err);
      return sendJson(res, 200, {
        fallback: true,
        error: err.message
      }, req);
    }
  }

  // Backend API: Answer Evaluation
  if (pathname === "/api/evaluate-answer" && req.method === "POST") {
    const env = loadEnv();
    const apiKey = (env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return sendJson(res, 200, { fallback: true }, req);
    }

    try {
      const body = await readRequestBody(req);
      const { skill, answer, jd, resume } = body;

      const prompt = `You are PrepMate AI evaluating a candidate's interview response for the skill "${skill.label}" (${skill.category}).

Target Job Description:
"""
${jd}
"""

The Question Asked:
"""
${skill.question}
"""

Candidate Resume Context:
"""
${resume}
"""

Candidate's Answer:
"""
${answer}
"""

Instructions:
1. Evaluate the answer's technical accuracy, depth, practical experience, trade-off understanding, and relevance.
2. Calculate an answer score from 1.0 to 5.0:
   - 4.1 to 5.0: Strong (Deep practical knowledge, mentions specific tools, architectures, trade-offs, handling edge cases)
   - 3.0 to 4.0: Developing (Understands the concept, reasonable baseline, but missing production depth or nuances)
   - 1.0 to 2.9: Gap (Vague, conceptual misunderstanding, lack of applied knowledge, or admission of no experience)
3. Provide "answerEvidence": 1 concise sentence summarizing the concrete technical evidence or gaps observed in their answer.
4. Provide "feedback": 1-2 conversational sentences spoken directly from PrepMate AI to the candidate. Be encouraging, highlighting what was strong and noting what specific depth or practice would elevate them to senior proficiency.

Return ONLY a JSON object:
{
  "score": 3.8,
  "level": "Developing",
  "answerEvidence": "Demonstrated understanding of Pandas and try/catch, but did not discuss distributed processing.",
  "feedback": "Solid explanation of error handling in local scripts! To reach the next level for this role, explore distributed batch processing with tools like Spark or Airflow."
}`;

      console.log(`[PrepMate Server] Evaluating answer for skill "${skill?.label || 'Unknown'}"...`);
      const evalData = await callGemini(
        apiKey,
        env.GEMINI_MODEL || "gemini-3.8-flash",
        prompt,
        "You are an objective and encouraging technical interviewer providing structured feedback."
      );
      console.log(`[PrepMate Server] Evaluated ${skill?.label}: score ${evalData?.score}/5 (${evalData?.level}).`);

      return sendJson(res, 200, {
        success: true,
        fallback: false,
        data: evalData
      }, req);
    } catch (err) {
      console.error("Gemini API Error in /api/evaluate-answer:", err);
      return sendJson(res, 200, {
        fallback: true,
        error: err.message
      }, req);
    }
  }

  // Backend API: Score-Calibrated Dynamic Learning Plan & Courses
  if (pathname === "/api/generate-learning-plan" && req.method === "POST") {
    const env = loadEnv();
    const apiKey = (env.GEMINI_API_KEY || "").trim();
    if (!apiKey) {
      return sendJson(res, 200, { fallback: true }, req);
    }

    try {
      const body = await readRequestBody(req);
      const { report, jd, resume } = body;

      const prompt = `You are PrepMate AI, an expert technical education and career planning architect.
A candidate has completed their technical assessment against a target role.

Target Job Description:
"""
${jd}
"""

Candidate Resume Context:
"""
${resume}
"""

Candidate's Final Assessed Skill Scores:
${JSON.stringify(report, null, 2)}

Instructions:
Generate a personalized, score-calibrated learning curriculum.
CRITICAL REQUIREMENT: The recommended courses and study depth MUST directly calibrate to the candidate's exact skill points:
- For Gap skills (Score < 2.5): Recommend Beginner & foundational courses, core theory, and introductory step-by-step tutorials to build baseline competence.
- For Developing skills (Score 2.5 to 3.9): Recommend Intermediate practical courses, real-world project builds, production architectures, and hands-on labs.
- For Strong skills (Score >= 4.0): Recommend Advanced topics, distributed scale, performance profiling, and system architecture.

For each skill assessed:
- "label": skill name
- "score": assessed score
- "level": level (Strong, Developing, Gap)
- "difficultyRecommended": "Beginner Foundations" | "Intermediate Applied" | "Advanced Mastery"
- "hours": realistic estimated hours to close the gap based on points
- "focusPath": 1-2 sentences on how to bridge their gap to role-readiness
- "proofTask": a concrete portfolio project / artifact tailored to their score level
- "resources": 2-3 specific, real-world high quality courses/resources:
  Format each resource as: [courseTitle, platform/provider (e.g. Coursera, freeCodeCamp, Udemy, Official Docs), timeEstimate, url, "Free" | "Paid optional", difficulty]

Return ONLY a JSON object:
{
  "summary": "1-2 sentence overall learning strategy based on candidate fit",
  "items": [
    {
      "label": "...",
      "score": 2.5,
      "level": "Gap",
      "difficultyRecommended": "Beginner Foundations",
      "hours": 12,
      "focusPath": "...",
      "proofTask": "...",
      "adjacent": ["Skill A", "Skill B"],
      "resources": [
        ["Course Title", "Provider", "X-Y hours", "https://...", "Free", "Beginner"]
      ]
    }
  ]
}`;

      console.log(`[PrepMate Server] Generating score-calibrated learning plan for ${report?.length || 0} skills...`);
      const planData = await callGemini(
        apiKey,
        env.GEMINI_MODEL || "gemini-3.8-flash",
        prompt,
        "You are an expert technical curriculum planner outputting structured JSON."
      );
      console.log(`[PrepMate Server] Learning plan generated successfully with ${planData?.items?.length || 0} custom courses.`);

      return sendJson(res, 200, {
        success: true,
        fallback: false,
        data: planData
      }, req);
    } catch (err) {
      console.error("Gemini API Error in /api/generate-learning-plan:", err);
      return sendJson(res, 200, {
        fallback: true,
        error: err.message
      }, req);
    }
  }

  // Static File Serving (strict allowlist + dotfile block + safe path resolution)
  const PUBLIC_FILES = new Set(["index.html", "app.js", "styles.css", "favicon.ico"]);
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch (_) {
    res.writeHead(400, { "Content-Type": "text/plain" });
    return res.end("Bad Request");
  }

  const requestedRel = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
  const pathSegments = requestedRel.split(/[\\/]/);
  if (pathSegments.some((seg) => seg.startsWith(".") || seg === "..") || !PUBLIC_FILES.has(requestedRel)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Not Found");
  }

  const resolvedRoot = path.resolve(ROOT_DIR);
  const filePath = path.resolve(resolvedRoot, requestedRel);
  if (filePath !== resolvedRoot && !filePath.startsWith(resolvedRoot + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    return res.end("Forbidden");
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not Found");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-cache"
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

const env = loadEnv();
const PORT = parseInt(env.PORT, 10) || 8000;

server.listen(PORT, () => {
  console.log(`PrepMate AI server running on http://localhost:${PORT}`);
  if (env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim()) {
    console.log(`Backend Gemini AI Active using model: ${env.GEMINI_MODEL}`);
  } else {
    console.log(`Backend running in fallback mode. Add GEMINI_API_KEY to .env to enable live Gemini AI.`);
  }
});
