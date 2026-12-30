const SKILL_LIBRARY = {
  python: {
    label: "Python",
    aliases: ["python", "pandas", "numpy", "fastapi", "flask"],
    category: "Programming",
    adjacent: ["SQL", "Data Analysis", "APIs"],
    question:
      "Describe a Python project where you had to process messy data or automate a workflow. What libraries did you choose, and how did you handle errors or edge cases?",
    keywords: ["pandas", "numpy", "api", "test", "exception", "logging", "dataframe", "automation", "validation"],
    resources: [
      ["Python foundations", "Kaggle Learn Python", "4-6 hours", "https://www.kaggle.com/learn/python", "Free"],
      ["Production APIs", "FastAPI official tutorial", "6-8 hours", "https://fastapi.tiangolo.com/tutorial/", "Free"],
      ["Structured Python course", "Coursera Python for Everybody", "10-12 hours", "https://www.coursera.org/specializations/python", "Paid optional"]
    ]
  },
  sql: {
    label: "SQL",
    aliases: ["sql", "postgres", "mysql", "joins", "window functions", "database"],
    category: "Data",
    adjacent: ["Data Modeling", "Analytics"],
    question:
      "A hiring manager asks for weekly active users by cohort and wants the trend split by plan type. How would you structure the SQL and validate the result?",
    keywords: ["join", "group by", "window", "cohort", "cte", "index", "aggregate", "validate", "null"],
    resources: [
      ["SQL practice", "Mode SQL Tutorial", "5-7 hours", "https://mode.com/sql-tutorial/", "Free"],
      ["Window functions", "PostgreSQL window function tutorial", "3-4 hours", "https://www.postgresql.org/docs/current/tutorial-window.html", "Free"],
      ["Structured SQL course", "Coursera SQL for Data Science", "8-10 hours", "https://www.coursera.org/learn/sql-for-data-science", "Paid optional"]
    ]
  },
  machine_learning: {
    label: "Machine Learning",
    aliases: ["machine learning", "ml", "classification", "regression", "model", "scikit-learn", "xgboost"],
    category: "AI",
    adjacent: ["Python", "Statistics", "Feature Engineering"],
    question:
      "Walk through how you would train and evaluate a model for candidate-job fit prediction. Include features, validation strategy, metrics, and failure cases.",
    keywords: ["train", "validation", "cross", "precision", "recall", "features", "baseline", "overfit", "bias", "metric"],
    resources: [
      ["ML foundations", "Google Machine Learning Crash Course", "12-15 hours", "https://developers.google.com/machine-learning/crash-course", "Free"],
      ["Model evaluation", "scikit-learn metrics and scoring guide", "6-8 hours", "https://scikit-learn.org/stable/modules/model_evaluation.html", "Free"],
      ["Structured ML course", "Coursera Machine Learning Specialization", "10-12 hours", "https://www.coursera.org/specializations/machine-learning", "Paid optional"]
    ]
  },
  llm: {
    label: "LLM Applications",
    aliases: ["llm", "large language model", "openai", "rag", "prompt", "agents", "langchain"],
    category: "AI",
    adjacent: ["APIs", "Prompt Evaluation", "Vector Search"],
    question:
      "Suppose an LLM agent must score skill proficiency from resume text and interview answers. How would you reduce hallucination and make the score explainable?",
    keywords: ["rubric", "grounding", "retrieval", "eval", "confidence", "schema", "citation", "guardrail", "human"],
    resources: [
      ["Structured outputs", "OpenAI Cookbook structured outputs intro", "3-4 hours", "https://cookbook.openai.com/examples/structured_outputs_intro", "Free"],
      ["LLM evaluation", "OpenAI Cookbook structured output evaluation", "4-6 hours", "https://cookbook.openai.com/examples/evaluation/use-cases/structured-outputs-evaluation", "Free"],
      ["Prompt engineering course", "DeepLearning.AI ChatGPT Prompt Engineering", "2-3 hours", "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", "Paid optional"]
    ]
  },
  javascript: {
    label: "JavaScript",
    aliases: ["javascript", "typescript", "node", "react", "frontend", "express"],
    category: "Programming",
    adjacent: ["APIs", "UI Engineering"],
    question:
      "Explain a web feature you built end to end. How did you manage state, API calls, error handling, and performance?",
    keywords: ["state", "api", "async", "component", "test", "typescript", "performance", "error", "accessibility"],
    resources: [
      ["Modern JS", "MDN JavaScript Guide", "8-10 hours", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "Free"],
      ["React practice", "React docs: Thinking in React", "4-6 hours", "https://react.dev/learn/thinking-in-react", "Free"],
      ["Structured frontend course", "Coursera HTML, CSS, and JavaScript", "8-10 hours", "https://www.coursera.org/learn/html-css-javascript-for-web-developers", "Paid optional"]
    ]
  },
  cloud: {
    label: "Cloud Deployment",
    aliases: ["aws", "azure", "gcp", "cloud", "docker", "kubernetes", "deployment", "ci/cd"],
    category: "Infrastructure",
    adjacent: ["APIs", "Security", "Observability"],
    question:
      "How would you deploy this assessment agent for a hackathon demo and later make it production-ready? Mention hosting, secrets, logs, and rollback.",
    keywords: ["docker", "env", "secret", "logs", "monitor", "rollback", "ci", "scale", "serverless"],
    resources: [
      ["Static deployment", "Netlify docs", "2-3 hours", "https://docs.netlify.com/", "Free"],
      ["Containers", "Docker Get Started", "5-7 hours", "https://docs.docker.com/get-started/", "Free"],
      ["Cloud foundations course", "Coursera Cloud Computing Basics", "8-10 hours", "https://www.coursera.org/learn/cloud-computing-basics", "Paid optional"]
    ]
  },
  communication: {
    label: "Communication",
    aliases: ["communication", "stakeholder", "presentation", "collaboration", "documentation"],
    category: "Professional",
    adjacent: ["Product Thinking", "Technical Writing"],
    question:
      "Tell me about a time you explained a technical tradeoff to a non-technical stakeholder. What changed because of your explanation?",
    keywords: ["stakeholder", "tradeoff", "impact", "clarity", "decision", "feedback", "document", "align"],
    resources: [
      ["Technical writing", "Google Technical Writing courses", "4-5 hours", "https://developers.google.com/tech-writing/overview", "Free"],
      ["Decision docs", "Atlassian DACI decision-making play", "2-3 hours", "https://www.atlassian.com/team-playbook/plays/daci", "Free"],
      ["Communication course", "Coursera Improve Your English Communication Skills", "8-10 hours", "https://www.coursera.org/specializations/improve-english", "Paid optional"]
    ]
  },
  statistics: {
    label: "Statistics",
    aliases: ["statistics", "probability", "hypothesis", "a/b test", "experiment", "metrics"],
    category: "Data",
    adjacent: ["Machine Learning", "Analytics"],
    question:
      "A learning plan improves completion rate from 42% to 47% in a pilot. How would you decide whether the improvement is meaningful?",
    keywords: ["sample", "significance", "confidence", "p-value", "effect", "control", "bias", "power"],
    resources: [
      ["Stats refresher", "Khan Academy statistics and probability", "8-10 hours", "https://www.khanacademy.org/math/statistics-probability", "Free"],
      ["Experimentation", "Evan Miller A/B testing guide", "3-4 hours", "https://www.evanmiller.org/how-not-to-run-an-ab-test.html", "Free"],
      ["Statistics course", "Coursera Basic Statistics", "8-10 hours", "https://www.coursera.org/learn/basic-statistics", "Paid optional"]
    ]
  },
  product: {
    label: "Product Thinking",
    aliases: ["product", "roadmap", "user research", "metrics", "prioritization"],
    category: "Product",
    adjacent: ["Communication", "Analytics"],
    question:
      "If users abandon the assessment after two questions, how would you diagnose the issue and prioritize improvements?",
    keywords: ["funnel", "user", "metric", "interview", "experiment", "prioritize", "hypothesis", "friction"],
    resources: [
      ["Product metrics", "Amplitude North Star Metric guide", "3-4 hours", "https://amplitude.com/en-us/blog/product-north-star-metric", "Free"],
      ["Decision framing", "Atlassian DACI decision-making play", "2-3 hours", "https://www.atlassian.com/team-playbook/plays/daci", "Free"],
      ["Product management course", "Coursera Digital Product Management", "8-10 hours", "https://www.coursera.org/learn/uva-darden-digital-product-management", "Paid optional"]
    ]
  }
};

const SAMPLE_JD = `AI Product Engineer Intern

We are looking for a builder who can prototype an AI-powered assessment agent. Required skills: Python, JavaScript/React, SQL, Machine Learning, LLM applications, and clear communication. The candidate should be able to parse resumes, design scoring rubrics, build a small web app, deploy it, and explain model limitations to stakeholders. Bonus: cloud deployment with Docker or serverless hosting.`;

const SAMPLE_RESUME = `Shaunak Sharma

Projects:
- Built a React dashboard for college placement analytics with charts and API calls.
- Created Python scripts using pandas to clean CSV files and generate weekly reports.
- Completed coursework in DBMS and wrote SQL joins, aggregations, and subqueries.
- Experimented with OpenAI prompts for summarizing resumes, but no formal RAG or evaluation pipeline yet.
- Presented project demos to faculty and documented setup steps.

Skills: Python, pandas, JavaScript, React, SQL, Git, HTML, CSS, communication.`;

const DEMO_ANSWERS = [
  "I used pandas dataframes to clean CSV files, validate missing values, and generate weekly reports. I added try/except blocks around file parsing and logged rows that failed validation.",
  "I would use joins between users, events, and plans, then group by cohort week and plan type. I would check nulls, compare totals against raw events, and use CTEs so each step is readable.",
  "I understand train/test splits and basic metrics. For job fit I would start with resume features and labels, use precision and recall, and watch for bias, but I have not shipped a full ML model.",
  "I would create a rubric and ask the LLM for structured JSON with confidence. I would ground scores in the resume and answer text, add evaluation examples, and let a human review low confidence cases.",
  "I have built React components with API calls and loading/error states. I used simple state hooks and split reusable chart components, but I have limited TypeScript testing experience.",
  "I would deploy the demo to Netlify or Render with environment variables for secrets, add logs, and keep rollback simple through Git commits.",
  "I explain tradeoffs with examples. In my dashboard project, I documented setup and presented limitations so faculty could decide what to use in the demo.",
  "I would inspect the funnel, interview users who dropped off, form a hypothesis about friction, and prioritize the smallest experiment that improves completion without weakening assessment quality."
];

const STORAGE_KEYS = {
  THEME: "skillpath-theme",
  SESSION: "prepmate-session-v1"
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url, fallbackQuery) {
  if (typeof url === "string" && /^https?:\/\//i.test(url.trim())) {
    return escapeHtml(url.trim());
  }
  return `https://www.google.com/search?q=${encodeURIComponent(fallbackQuery || "programming course")}`;
}

function trimTrailingPeriod(text) {
  return String(text ?? "").trim().replace(/\.+$/, "");
}

function pickDemoAnswer(skill, index) {
  if (skill && typeof skill.sampleAnswer === "string" && skill.sampleAnswer.trim()) {
    return skill.sampleAnswer.trim();
  }
  const matchers = [
    { keys: ["python", "pandas", "numpy", "csv", "automation", "fastapi", "flask"], idx: 0 },
    { keys: ["sql", "database", "cohort", "query", "schema", "postgres", "mysql"], idx: 1 },
    { keys: ["machine learning", "ml", "model", "train", "classification", "regression", "scikit"], idx: 2 },
    { keys: ["llm", "rag", "prompt", "agent", "rubric", "hallucination", "openai", "gemini"], idx: 3 },
    { keys: ["javascript", "react", "frontend", "web", "ui", "state", "typescript", "node"], idx: 4 },
    { keys: ["cloud", "docker", "deploy", "container", "aws", "gcp", "azure", "ci/cd", "serverless"], idx: 5 },
    { keys: ["communication", "stakeholder", "present", "tradeoff", "documentation", "limitation"], idx: 6 },
    { keys: ["product", "funnel", "roadmap", "priorit", "metric", "user", "experiment"], idx: 7 }
  ];
  const labelText = normalize(`${skill?.label || ""} ${skill?.category || ""}`);
  const labelMatch = matchers.find((m) => m.keys.some((k) => labelText.includes(k)));
  if (labelMatch) return DEMO_ANSWERS[labelMatch.idx];

  const questionText = normalize(skill?.question || "");
  const questionMatch = matchers.find((m) => m.keys.some((k) => questionText.includes(k)));
  return DEMO_ANSWERS[questionMatch ? questionMatch.idx : index % DEMO_ANSWERS.length];
}

let state = {
  skills: [],
  currentSkillIndex: 0,
  responses: [],
  evaluations: [],
  report: null,
  interviewStarted: false,
  awaitingInterviewConsent: false,
  usingGemini: false
};

const els = {
  jobDescription: document.getElementById("jobDescription"),
  resumeFile: document.getElementById("resumeFile"),
  resumeText: document.getElementById("resumeText"),
  resumeDrop: document.getElementById("resumeDrop"),
  resumeFileName: document.getElementById("resumeFileName"),
  resumeFileStatus: document.getElementById("resumeFileStatus"),
  clearResumeBtn: document.getElementById("clearResumeBtn"),
  analyzeBtn: document.getElementById("analyzeBtn"),
  loadSampleBtn: document.getElementById("loadSampleBtn"),
  startInterviewBtn: document.getElementById("startInterviewBtn"),
  declineInterviewBtn: document.getElementById("declineInterviewBtn"),
  simulateBtn: document.getElementById("simulateBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  newSessionBtn: document.getElementById("newSessionBtn"),
  retryGeminiBtn: document.getElementById("retryGeminiBtn"),
  interviewProgressText: document.getElementById("interviewProgressText"),
  interviewProgressBar: document.getElementById("interviewProgressBar"),
  chatLog: document.getElementById("chatLog"),
  answerForm: document.getElementById("answerForm"),
  candidateAnswer: document.getElementById("candidateAnswer"),
  submitAnswerBtn: document.getElementById("submitAnswerBtn"),
  scoreCards: document.getElementById("scoreCards"),
  learningPlan: document.getElementById("learningPlan"),
  skillMap: document.getElementById("skillMap"),
  exportBtn: document.getElementById("exportBtn"),
  skillCount: document.getElementById("skillCount"),
  gapCount: document.getElementById("gapCount"),
  fitScore: document.getElementById("fitScore"),
  aiStatusBadge: document.getElementById("aiStatusBadge")
};

const CDN = {
  mammoth: "https://unpkg.com/mammoth@1.7.2/mammoth.browser.min.js",
  pdfjs: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"
};

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  els.themeToggleBtn.textContent = theme === "dark" ? "Light" : "Dark";
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  drawSkillMap(state.report || []);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}

function toggleTheme() {
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
}

function getApiBaseUrl() {
  if (typeof window !== "undefined" && window.location) {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      if (window.location.port === "8000") {
        return "";
      }
    }
  }
  return "http://localhost:8000";
}

async function checkBackendStatus() {
  const badge = els.aiStatusBadge;
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/status`, {
      method: "GET",
      cache: "no-store"
    });
    if (res.ok) {
      const data = await res.json();
      if (data.active) {
        state.backendAvailable = true;
        state.activeModel = data.model || "gemini-3.8-flash";
        if (badge) {
          badge.className = "ai-status-badge ai-status-active";
          badge.innerHTML = `<span class="status-dot"></span> Gemini AI Active`;
          badge.title = `Connected to PrepMate backend on port 8000 (${state.activeModel})`;
        }
        return true;
      }
    }
  } catch (err) {
    // Backend server offline or unreachable
  }

  state.backendAvailable = false;
  if (badge) {
    badge.className = "ai-status-badge ai-status-offline";
    badge.innerHTML = `<span class="status-dot"></span> Offline Heuristic Mode`;
    badge.title = "Backend server not responding on http://localhost:8000. Start 'node server.js' to enable live Gemini AI.";
  }
  return false;
}

async function analyzeSkillsBackend(jd, resume) {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/analyze-skills`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jd, resume })
    });
    if (!res.ok) {
      const errText = await res.text();
      return { fallback: true, error: `HTTP ${res.status}: ${errText}` };
    }
    return await res.json();
  } catch (err) {
    return { fallback: true, error: err.message };
  }
}

async function evaluateAnswerBackend(skill, answer, jd, resume) {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/evaluate-answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill, answer, jd, resume })
    });
    if (!res.ok) {
      const errText = await res.text();
      return { fallback: true, error: `HTTP ${res.status}: ${errText}` };
    }
    return await res.json();
  } catch (err) {
    return { fallback: true, error: err.message };
  }
}

async function generateLearningPlanBackend(report, jd, resume) {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/generate-learning-plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ report, jd, resume })
    });
    if (!res.ok) {
      const errText = await res.text();
      return { fallback: true, error: `HTTP ${res.status}: ${errText}` };
    }
    return await res.json();
  } catch (err) {
    return { fallback: true, error: err.message };
  }
}

function renderPlanFromAi(planData) {
  if (!planData || !planData.items || !planData.items.length) {
    return `<div class="plan-item"><p>Assessment complete. All skills validated at interview-ready proficiency!</p></div>`;
  }

  const header = planData.summary
    ? `<p style="margin-bottom: 16px; color: var(--muted); font-size: 13.5px; line-height: 1.5;">${escapeHtml(planData.summary)}</p>`
    : "";

  const items = planData.items
    .map((item) => {
      const hours = Number(item.hours) || Math.max(6, Math.ceil((4.5 - Number(item.score || 0)) * 6));
      const levelDiff =
        item.difficultyRecommended ||
        (item.score < 2.8 ? "Beginner Foundations" : item.score < 4.0 ? "Intermediate Applied" : "Advanced Mastery");
      const diffBadge = `<span class="resource-access" style="font-weight: 600;">${escapeHtml(levelDiff)}</span>`;
      const resourcesList = Array.isArray(item.resources) ? item.resources : [];
      const resources = resourcesList
        .map((res) => {
          if (Array.isArray(res)) {
            const [title, source, time, url, access, diff] = res;
            const diffTag = diff ? `<span class="resource-access">${escapeHtml(diff)}</span>` : "";
            const href = safeUrl(url, `${title || "course"} ${source || ""}`);
            return `<li><strong>${escapeHtml(title)}:</strong> <a href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(source || "Course Link")}</a> <span class="resource-access">${escapeHtml(access || "Free")}</span> ${diffTag} (${escapeHtml(time || "Self-paced")})</li>`;
          } else if (res && typeof res === "object") {
            const href = safeUrl(res.url, `${res.title || "course"} ${res.source || res.provider || ""}`);
            const diffTag = res.difficulty ? `<span class="resource-access">${escapeHtml(res.difficulty)}</span>` : "";
            return `<li><strong>${escapeHtml(res.title || "Study Resource")}:</strong> <a href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.source || res.provider || "Course Link")}</a> <span class="resource-access">${escapeHtml(res.access || "Free")}</span> ${diffTag} (${escapeHtml(res.time || "Self-paced")})</li>`;
          }
          return "";
        })
        .join("");

      return `<div class="plan-item">
      <h4>${escapeHtml(item.label)} | ${escapeHtml(item.score)}/5 (${escapeHtml(item.level)}) • ${hours} hours ${diffBadge}</h4>
      <p><strong>Focus Path:</strong> ${escapeHtml(item.focusPath || "Level up through targeted hands-on practice.")}</p>
      <ul>${resources}<li><strong>Proof task:</strong> ${escapeHtml(item.proofTask || "Build a small portfolio project demonstrating this skill.")}</li></ul>
    </div>`;
    })
    .join("");

  return header + items;
}

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, " ");
}

function loadScriptOnce(src, globalName) {
  if (window[globalName]) return Promise.resolve(window[globalName]);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-loader="${globalName}"]`);
    if (existing) {
      existing.addEventListener("load", () => resolve(window[globalName]));
      existing.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.dataset.loader = globalName;
    script.onload = () => resolve(window[globalName]);
    script.onerror = () => reject(new Error(`Could not load ${globalName}`));
    document.head.appendChild(script);
  });
}

function cleanExtractedText(text) {
  return text
    .replace(/\r/g, "\n")
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[^\S\n]{2,}/g, " ")
    .trim();
}

function decodePdfLiteralText(raw) {
  const literals = [];
  const literalPattern = /\(([^()]{2,})\)\s*Tj|\[([^\]]+)\]\s*TJ/g;
  let match = literalPattern.exec(raw);
  while (match) {
    const value = match[1] || match[2] || "";
    const cleaned = value
      .replace(/\\([()\\])/g, "$1")
      .replace(/\\n/g, " ")
      .replace(/\\r/g, " ")
      .replace(/<([0-9A-Fa-f]{2,})>/g, " ");
    literals.push(cleaned);
    match = literalPattern.exec(raw);
  }
  return cleanExtractedText(literals.join(" "));
}

async function extractPdf(file) {
  const buffer = await file.arrayBuffer();
  try {
    const pdfjs = await loadScriptOnce(CDN.pdfjs, "pdfjsLib");
    pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjs.getDocument({ data: buffer }).promise;
    const pages = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => item.str).join(" "));
    }
    return cleanExtractedText(pages.join("\n\n"));
  } catch (error) {
    const raw = new TextDecoder("latin1").decode(buffer);
    return decodePdfLiteralText(raw);
  }
}

async function extractDocx(file) {
  const buffer = await file.arrayBuffer();
  try {
    const mammoth = await loadScriptOnce(CDN.mammoth, "mammoth");
    const result = await mammoth.extractRawText({ arrayBuffer: buffer });
    return cleanExtractedText(result.value);
  } catch (error) {
    const raw = new TextDecoder("utf-8", { fatal: false }).decode(buffer);
    const xmlText = raw
      .replace(/<w:tab\/>/g, " ")
      .replace(/<\/w:p>/g, "\n")
      .replace(/<[^>]+>/g, " ");
    return cleanExtractedText(xmlText);
  }
}

async function extractDoc(file) {
  const buffer = await file.arrayBuffer();
  const latin = new TextDecoder("latin1").decode(buffer);
  const utf16 = new TextDecoder("utf-16le").decode(buffer);
  const best = utf16.replace(/[^\x20-\x7E\n\r\t]/g, " ").length > latin.replace(/[^\x20-\x7E\n\r\t]/g, " ").length ? utf16 : latin;
  const words = best.match(/[A-Za-z0-9@+#./,&() -]{3,}/g) || [];
  return cleanExtractedText(words.join(" "));
}

async function extractResumeFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  if (file.type === "application/pdf" || extension === "pdf") return extractPdf(file);
  if (extension === "docx") return extractDocx(file);
  if (extension === "doc") return extractDoc(file);
  return cleanExtractedText(await file.text());
}

async function handleResumeFile(file) {
  if (!file) return;
  els.resumeFileName.textContent = file.name;
  els.resumeFileStatus.textContent = "Extracting resume text...";
  els.analyzeBtn.disabled = true;

  try {
    const text = await extractResumeFile(file);
    els.resumeText.value = text;
    els.resumeFileStatus.textContent = text
      ? `${text.split(/\s+/).length} words extracted. Review or edit before analysis.`
      : "No text was found. Try DOCX/PDF text export or paste into the preview.";
  } catch (error) {
    els.resumeFileStatus.textContent = "Extraction failed. Paste the resume text into the preview box.";
    addMessage("I could not extract text from that file. You can paste or correct the resume text in the preview area and continue.");
  } finally {
    els.analyzeBtn.disabled = false;
  }
}

function clearResume() {
  els.resumeFile.value = "";
  els.resumeText.value = "";
  els.resumeFileName.textContent = "Upload PDF, DOC, or DOCX";
  els.resumeFileStatus.textContent = "The extracted resume text can be reviewed before analysis.";
}

function detectSkills(text) {
  const normalized = normalize(text);
  return Object.entries(SKILL_LIBRARY)
    .filter(([, skill]) => skill.aliases.some((alias) => normalized.includes(alias)))
    .map(([id, skill]) => ({ id, ...skill }));
}

function uniqueById(skills) {
  const seen = new Set();
  return skills.filter((skill) => {
    if (seen.has(skill.id)) return false;
    seen.add(skill.id);
    return true;
  });
}

function inferRequiredSkills(jd) {
  const detected = detectSkills(jd);
  const fallback = ["python", "javascript", "sql", "machine_learning", "llm", "communication"].map((id) => ({
    id,
    ...SKILL_LIBRARY[id]
  }));
  return uniqueById(detected.length ? detected : fallback);
}

function resumeSignal(skill, resume) {
  const normalized = normalize(resume);
  const matchedAliases = (skill.aliases || []).filter((alias) => normalized.includes(alias));
  const projectEvidence = ["built", "created", "project", "deployed", "implemented", "designed", "presented"].filter((word) =>
    normalized.includes(word)
  ).length;
  const score = Math.min(5, matchedAliases.length * 1.5 + Math.min(2, projectEvidence * 0.3));
  return {
    score: Number(score.toFixed(1)),
    evidence: matchedAliases.length ? matchedAliases.join(", ") : "No direct resume evidence"
  };
}

function answerSignal(skill, answer) {
  const normalized = normalize(answer);
  const keywordHits = (skill.keywords || []).filter((keyword) => normalized.includes(keyword));
  const concreteSignals = ["i built", "i used", "we used", "because", "tradeoff", "validated", "tested", "deployed"].filter((phrase) =>
    normalized.includes(phrase)
  );
  const uncertaintyPenalty = ["not sure", "never", "no experience", "limited"].filter((phrase) => normalized.includes(phrase)).length;
  const raw = keywordHits.length * 0.65 + concreteSignals.length * 0.55 - uncertaintyPenalty * 0.55;
  const score = Math.max(0.5, Math.min(5, raw + 1));
  return {
    score: Number(score.toFixed(1)),
    evidence: keywordHits.length ? keywordHits.slice(0, 5).join(", ") : "Low technical specificity"
  };
}

function combinedScore(resumeScore, answerScore) {
  return Number((resumeScore * 0.35 + answerScore * 0.65).toFixed(1));
}

function levelFor(score) {
  if (score >= 4.1) return "Strong";
  if (score >= 3) return "Developing";
  return "Gap";
}

function setInterviewControls(mode) {
  const awaiting = mode === "awaiting";
  const active = mode === "active";
  const canStart = awaiting || mode === "paused";
  els.startInterviewBtn.disabled = !canStart;
  els.declineInterviewBtn.disabled = !awaiting;
  els.candidateAnswer.disabled = !active;
  els.submitAnswerBtn.disabled = !active;
}

function addMessage(text, type = "agent", isHtml = false) {
  const node = document.createElement("div");
  node.className = `message ${type}`;
  if (isHtml) {
    node.innerHTML = text;
  } else if (typeof text === "string" && text.includes("**")) {
    const formatted = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    node.innerHTML = formatted;
  } else {
    node.textContent = text;
  }
  els.chatLog.appendChild(node);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
  return node;
}

function updateInterviewProgress(current, total, done = false) {
  if (!els.interviewProgressText || !els.interviewProgressBar) return;
  if (!total) {
    els.interviewProgressText.hidden = true;
    els.interviewProgressBar.hidden = true;
    return;
  }
  const clamped = Math.min(current, total);
  const pct = done ? 100 : Math.round((clamped / total) * 100);
  els.interviewProgressText.hidden = false;
  els.interviewProgressBar.hidden = false;
  els.interviewProgressText.textContent = done
    ? `Completed ${total} of ${total} questions`
    : `Question ${Math.min(clamped + 1, total)} of ${total}`;
  const fill = els.interviewProgressBar.querySelector("span");
  if (fill) fill.style.width = `${pct}%`;
}

function setRetryVisible(visible) {
  if (els.retryGeminiBtn) els.retryGeminiBtn.hidden = !visible;
}

function saveSession() {
  try {
    const payload = {
      jd: els.jobDescription.value,
      resume: els.resumeText.value,
      resumeFileName: els.resumeFileName.textContent,
      resumeFileStatus: els.resumeFileStatus.textContent,
      skills: state.skills,
      report: state.report,
      aiPlanData: state.aiPlanData || null,
      usingGemini: state.usingGemini,
      savedAt: Date.now()
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(payload));
  } catch (_) {}
}

function restoreSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.report) || !saved.report.length) return false;

    els.jobDescription.value = saved.jd || "";
    els.resumeText.value = saved.resume || "";
    if (saved.resumeFileName) els.resumeFileName.textContent = saved.resumeFileName;
    if (saved.resumeFileStatus) els.resumeFileStatus.textContent = saved.resumeFileStatus;

    state.skills = Array.isArray(saved.skills) ? saved.skills : saved.report;
    state.report = saved.report;
    state.aiPlanData = saved.aiPlanData || null;
    state.usingGemini = Boolean(saved.usingGemini);
    state.interviewStarted = false;
    state.awaitingInterviewConsent = false;

    renderScoreCards(saved.report);
    drawSkillMap(saved.report);
    updateSummary(saved.report);
    els.learningPlan.innerHTML = state.aiPlanData
      ? renderPlanFromAi(state.aiPlanData)
      : buildLearningPlan(saved.report);
    updateInterviewProgress(saved.report.length, saved.report.length, true);
    addMessage("Restored your last saved assessment. Click **New Session** to start fresh.");
    return true;
  } catch (_) {
    return false;
  }
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  els.jobDescription.value = "";
  clearResume();
  state = {
    skills: [],
    currentSkillIndex: 0,
    responses: [],
    evaluations: [],
    report: null,
    aiPlanData: null,
    interviewStarted: false,
    awaitingInterviewConsent: false,
    usingGemini: false
  };
  els.chatLog.innerHTML = "";
  addMessage("Add a JD and resume at the top. After analysis, I will ask whether you want to start the interview before asking any skill questions.");
  els.scoreCards.innerHTML = "";
  els.learningPlan.innerHTML = "";
  drawSkillMap([]);
  updateSummary([]);
  updateInterviewProgress(0, 0);
  setRetryVisible(false);
  setInterviewControls("idle");
}

function askCurrentQuestion() {
  const skill = state.skills[state.currentSkillIndex];
  if (!skill) {
    finishAssessment();
    return;
  }
  updateInterviewProgress(state.currentSkillIndex, state.skills.length);
  const categoryBadge = skill.category ? ` [${skill.category}]` : "";
  addMessage(`Skill ${state.currentSkillIndex + 1}/${state.skills.length}: **${skill.label}**${categoryBadge}\n\n${skill.question}`);
  els.candidateAnswer.disabled = false;
  els.submitAnswerBtn.disabled = false;
  els.candidateAnswer.value = "";
  els.candidateAnswer.focus();
}

function startInterview() {
  if (!state.skills.length) {
    addMessage("Analyze a job description and resume first, then I can start the interview.");
    return;
  }
  if (!state.awaitingInterviewConsent && state.interviewStarted) return;

  state.interviewStarted = true;
  state.awaitingInterviewConsent = false;
  addMessage("Yes, start the interview.", "candidate");
  addMessage("Great. I will ask one applied question per required skill and use your answers for the final score.");
  setInterviewControls("active");
  askCurrentQuestion();
}

function declineInterview() {
  if (!state.awaitingInterviewConsent) return;
  state.awaitingInterviewConsent = false;
  state.interviewStarted = false;
  addMessage("Not now.", "candidate");
  addMessage("No problem. Your detected skills are ready. Start the interview whenever you want to generate final scores and a learning plan.");
  setInterviewControls("paused");
}

function renderScoreCards(report = []) {
  els.scoreCards.innerHTML = "";
  const template = document.getElementById("scoreCardTemplate");

  report.forEach((item, index) => {
    const card = template.content.cloneNode(true);
    const article = card.querySelector(".score-card");
    if (article) article.style.animationDelay = `${Math.min(index * 55, 330)}ms`;
    card.querySelector("h3").textContent = item.label;
    card.querySelector(".skill-meta").textContent = `${item.category} • ${item.score}/5`;
    const badge = card.querySelector(".level-badge");
    if (badge) {
      badge.textContent = item.level;
      badge.classList.add(item.level.toLowerCase());
    }
    const meter = card.querySelector(".meter span");
    const targetWidth = `${(item.score / 5) * 100}%`;
    meter.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        meter.style.width = targetWidth;
      });
    });
    if (item.score < 3) meter.classList.add("low");
    else if (item.score < 4.1) meter.classList.add("mid");
    card.querySelector(".score-note").textContent = `Resume: ${trimTrailingPeriod(item.resumeEvidence)}. Answer: ${trimTrailingPeriod(item.answerEvidence)}.`;
    els.scoreCards.appendChild(card);
  });
}

function buildLearningPlan(report) {
  const gaps = report.filter((item) => item.score < 4.1).sort((a, b) => a.score - b.score);
  if (!gaps.length) {
    return `<h3>Learning Plan</h3><div class="plan-item"><h4>Maintain momentum</h4><p>The candidate is role-ready on the detected skill set. Suggested next step: build one deployed capstone and gather peer feedback.</p></div>`;
  }

  const planItems = gaps.map((item) => {
    const missing = Math.max(0, 4.2 - item.score);
    const hours = Math.ceil(missing * 7 + (item.level === "Gap" ? 6 : 2));
    const adjacent = Array.isArray(item.adjacent) ? item.adjacent.join(", ") : "Related skills";
    const resourcesList = Array.isArray(item.resources) ? item.resources : [];
    const resources = resourcesList
      .map((res) => {
        if (Array.isArray(res)) {
          const [title, source, time, url, access] = res;
          const href = safeUrl(url, `${title || "course"} ${source || ""}`);
          return `<li><strong>${escapeHtml(title)}:</strong> <a href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(source)}</a> <span class="resource-access">${escapeHtml(access || "Free")}</span> (${escapeHtml(time || "Self-paced")})</li>`;
        } else if (res && typeof res === "object") {
          const href = safeUrl(res.url, `${res.title || "course"} ${res.source || ""}`);
          return `<li><strong>${escapeHtml(res.title || "Study Resource")}:</strong> <a href="${href}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.source || res.title)}</a> <span class="resource-access">${escapeHtml(res.access || "Free")}</span> (${escapeHtml(res.time || "Self-paced")})</li>`;
        }
        return "";
      })
      .join("");
    return `<div class="plan-item">
      <h4>${escapeHtml(item.label)} | ${hours}-${hours + 4} hours</h4>
      <p>Focus path: use adjacent strengths in ${escapeHtml(adjacent)} to close the gap from ${escapeHtml(item.score)}/5 to interview-ready proficiency.</p>
      <ul>${resources}<li><strong>Proof task:</strong> build a portfolio demonstration exhibiting ${escapeHtml(item.label)} in production conditions.</li></ul>
    </div>`;
  });

  return `<h3>Learning Plan</h3>${planItems.join("")}`;
}

function wrapChartLabel(label, maxChars = 12) {
  const words = String(label || "").trim().split(/\s+/);
  if (!words.length) return [""];
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
      if (lines.length === 1) break;
    }
  }
  if (current && lines.length < 2) lines.push(current);
  if (lines.length === 2 && words.join(" ").length > lines.join(" ").length && !lines[1].endsWith("…")) {
    lines[1] = lines[1].length >= maxChars ? `${lines[1].slice(0, maxChars - 1)}…` : `${lines[1]}…`;
  }
  return lines;
}

function drawSkillMap(report = []) {
  const canvas = els.skillMap;
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const styles = getComputedStyle(document.body);
  const field = styles.getPropertyValue("--field").trim();
  const line = styles.getPropertyValue("--line").trim();
  const muted = styles.getPropertyValue("--muted").trim();
  const ink = styles.getPropertyValue("--ink").trim();
  const green = styles.getPropertyValue("--green").trim();
  const amber = styles.getPropertyValue("--amber").trim();
  const red = styles.getPropertyValue("--red").trim();
  canvas.width = Math.max(320, Math.floor(rect.width * ratio));
  canvas.height = Math.floor(196 * ratio);
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, rect.width, 196);

  ctx.fillStyle = field;
  ctx.fillRect(0, 0, rect.width, 196);

  // Subtle horizontal guide lines for 1-5 scale
  ctx.strokeStyle = line;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.45;
  for (let level = 1; level <= 5; level += 1) {
    const gy = 142 - level * 24;
    ctx.beginPath();
    ctx.moveTo(24, gy);
    ctx.lineTo(rect.width - 16, gy);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.strokeStyle = line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(24, 142);
  ctx.lineTo(rect.width - 16, 142);
  ctx.stroke();

  if (!report.length) {
    ctx.fillStyle = muted;
    ctx.font = "13px system-ui";
    ctx.fillText("Skill map appears after analysis", 24, 92);
    return;
  }

  const gap = (rect.width - 60) / Math.max(1, report.length);
  const barWidth = Math.min(44, gap * 0.6);

  report.forEach((item, index) => {
    const x = 30 + gap * index + gap / 2;
    const barHeight = Math.max(2, item.score * 24);
    const y = 142 - barHeight;
    const color = item.score >= 4.1 ? green : item.score >= 3 ? amber : red;
    const r = Math.min(5, barWidth / 2, barHeight);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - barWidth / 2, 142);
    ctx.lineTo(x - barWidth / 2, y + r);
    ctx.quadraticCurveTo(x - barWidth / 2, y, x - barWidth / 2 + r, y);
    ctx.lineTo(x + barWidth / 2 - r, y);
    ctx.quadraticCurveTo(x + barWidth / 2, y, x + barWidth / 2, y + r);
    ctx.lineTo(x + barWidth / 2, 142);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = ink;
    ctx.font = "bold 12px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(item.score, x, y - 8);

    ctx.font = "11px system-ui";
    const lines = wrapChartLabel(item.label, Math.max(8, Math.floor(gap / 7)));
    lines.forEach((lineText, lineIndex) => {
      ctx.fillText(lineText, x, 162 + lineIndex * 14);
    });
  });
}

function updateSummary(report = []) {
  const gaps = report.filter((item) => item.score < 3).length;
  const fit = report.length
    ? Math.round((report.reduce((sum, item) => sum + item.score, 0) / (report.length * 5)) * 100)
    : 0;
  els.skillCount.textContent = `${report.length || state.skills.length} skills`;
  els.gapCount.textContent = `${gaps} gaps`;
  els.fitScore.textContent = `${fit}% fit`;
}

async function finishAssessment() {
  const resume = els.resumeText.value;
  const report = state.skills.map((skill, index) => {
    let resumeScore, resumeEvidence, answerScore, answerEvidence, level;

    const aiEval = state.evaluations[index];
    if (aiEval) {
      resumeScore = typeof skill.resumeScore === "number" ? skill.resumeScore : 3.0;
      resumeEvidence = skill.resumeEvidence || "Analyzed from resume";
      answerScore = typeof aiEval.score === "number" ? aiEval.score : 3.5;
      answerEvidence = aiEval.answerEvidence || "Evaluated by Gemini AI";
    } else {
      const resumeResult = resumeSignal(skill, resume);
      const answerResult = answerSignal(skill, state.responses[index] || "");
      resumeScore = resumeResult.score;
      resumeEvidence = resumeResult.evidence;
      answerScore = answerResult.score;
      answerEvidence = answerResult.evidence;
    }

    const score = combinedScore(resumeScore, answerScore);
    level = levelFor(score);

    return {
      ...skill,
      score,
      level,
      resumeEvidence,
      answerEvidence,
      answer: state.responses[index] || ""
    };
  });

  state.report = report;
  renderScoreCards(report);
  drawSkillMap(report);
  updateSummary(report);

  if (state.usingGemini) {
    els.learningPlan.innerHTML = `<div class="plan-item"><p><span class="spinner"></span> Generating courses and growth roadmap calibrated to your exact skill scores...</p></div>`;
    const planResult = await generateLearningPlanBackend(report, els.jobDescription.value, els.resumeText.value);
    if (planResult && planResult.success && planResult.data) {
      state.aiPlanData = planResult.data;
      els.learningPlan.innerHTML = renderPlanFromAi(planResult.data);
    } else {
      state.aiPlanData = null;
      els.learningPlan.innerHTML = buildLearningPlan(report);
    }
  } else {
    state.aiPlanData = null;
    els.learningPlan.innerHTML = buildLearningPlan(report);
  }

  updateInterviewProgress(report.length, report.length, true);
  saveSession();
  addMessage(
    state.usingGemini
      ? "Assessment complete! Google Gemini evaluated your answers against the role requirements and built your score-calibrated learning plan."
      : "Assessment complete. I generated the proficiency scores, gap analysis, and a personalized adjacent-skill learning plan."
  );
  state.interviewStarted = false;
  state.awaitingInterviewConsent = false;
  setInterviewControls("idle");
}

async function startAnalysis() {
  const jd = els.jobDescription.value.trim();
  const resume = els.resumeText.value.trim();
  if (!jd || !resume) {
    addMessage("Please add a job description and upload a resume file first. If extraction is imperfect, review the resume preview before analysis.");
    return;
  }

  els.chatLog.innerHTML = "";
  els.scoreCards.innerHTML = "";
  els.learningPlan.innerHTML = "";
  drawSkillMap([]);
  updateSummary([]);
  updateInterviewProgress(0, 0);
  setRetryVisible(false);
  els.analyzeBtn.disabled = true;

  // Check backend server availability
  await checkBackendStatus();

  const analyzingNode = document.createElement("div");
  analyzingNode.className = "message agent chat-thinking";
  analyzingNode.innerHTML = `<span class="spinner"></span> ${
    state.backendAvailable
      ? "Gemini AI is analyzing the job description and candidate resume..."
      : "Analyzing Job Description & Resume..."
  }`;
  els.chatLog.appendChild(analyzingNode);

  const result = await analyzeSkillsBackend(jd, resume);
  analyzingNode.remove();

  if (result && result.success && result.data && result.data.skills && result.data.skills.length > 0) {
    state.skills = result.data.skills;
    state.currentSkillIndex = 0;
    state.responses = [];
    state.evaluations = [];
    state.report = null;
    state.aiPlanData = null;
    state.interviewStarted = false;
    state.awaitingInterviewConsent = true;
    state.usingGemini = true;

    const role = result.data.roleTitle || "Target Role";
    const skillNames = result.data.skills.map((s) => s.label).join(", ");

    addMessage(`🎯 **Target Role:** ${role}`);
    if (result.data.matchSummary) {
      addMessage(result.data.matchSummary);
    }
    addMessage(
      `I identified ${result.data.skills.length} critical competencies: **${skillNames}**.\n\nI’ve crafted practical scenario questions tailored specifically to your background and the role requirements. Ready to begin?`
    );

    setRetryVisible(false);
    setInterviewControls("awaiting");
    els.analyzeBtn.disabled = false;
    document.querySelector(".agent-pane").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  // If Gemini failed or backend is unreachable, explain why to the user
  if (result && result.error) {
    setRetryVisible(true);
    addMessage(`⚠️ **Backend Notice:** Could not generate Gemini questions (${result.error}). Running with offline deterministic scanner.`);
  } else if (!state.backendAvailable) {
    setRetryVisible(true);
    addMessage(`⚠️ **Backend Notice:** PrepMate Node server is not responding at http://localhost:8000. Running with offline deterministic scanner. Start 'node server.js' to enable live Gemini questions.`);
  }

  // Fallback heuristic scanner
  const required = inferRequiredSkills(jd);
  const resumeSkills = detectSkills(resume);
  state = {
    skills: required,
    currentSkillIndex: 0,
    responses: [],
    evaluations: [],
    report: null,
    aiPlanData: null,
    interviewStarted: false,
    awaitingInterviewConsent: true,
    usingGemini: false
  };

  addMessage(
    `I found ${required.length} required skills: ${required.map((skill) => skill.label).join(", ")}. Resume already signals: ${
      resumeSkills.length ? resumeSkills.map((skill) => skill.label).join(", ") : "none of the required skills"
    }. Do you want to start the interview now?`
  );
  addMessage("If you start, I will ask one scenario question per skill. If not, I will keep the detected skill set ready and wait.");

  setInterviewControls("awaiting");
  els.analyzeBtn.disabled = false;
  document.querySelector(".agent-pane").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function submitAnswer(event) {
  if (event && event.preventDefault) event.preventDefault();
  const answer = els.candidateAnswer.value.trim();
  if (!answer) return;

  const currentSkill = state.skills[state.currentSkillIndex];
  addMessage(answer, "candidate");
  state.responses.push(answer);
  els.candidateAnswer.value = "";
  els.candidateAnswer.disabled = true;
  els.submitAnswerBtn.disabled = true;

  if (state.usingGemini && currentSkill) {
    const thinkingNode = document.createElement("div");
    thinkingNode.className = "message agent chat-thinking";
    thinkingNode.innerHTML = `<span class="spinner"></span> Evaluating your response...`;
    els.chatLog.appendChild(thinkingNode);
    els.chatLog.scrollTop = els.chatLog.scrollHeight;

    const evalResult = await evaluateAnswerBackend(
      currentSkill,
      answer,
      els.jobDescription.value,
      els.resumeText.value
    );
    thinkingNode.remove();

    if (evalResult && evalResult.success && evalResult.data) {
      const evaluation = evalResult.data;
      state.evaluations[state.currentSkillIndex] = evaluation;

      const feedbackNode = document.createElement("div");
      feedbackNode.className = "message agent chat-feedback";
      feedbackNode.innerHTML = `<span class="chat-feedback-tag">PrepMate Feedback (${escapeHtml(evaluation.level)} • ${escapeHtml(evaluation.score)}/5)</span><br/>${escapeHtml(evaluation.feedback)}`;
      els.chatLog.appendChild(feedbackNode);
      els.chatLog.scrollTop = els.chatLog.scrollHeight;
    } else {
      const fallbackNode = document.createElement("div");
      fallbackNode.className = "message agent chat-fallback-note";
      fallbackNode.textContent = "Live evaluation unavailable for this answer — it will be scored offline using heuristic rules.";
      els.chatLog.appendChild(fallbackNode);
      els.chatLog.scrollTop = els.chatLog.scrollHeight;
    }
  }

  state.currentSkillIndex += 1;
  if (state.currentSkillIndex < state.skills.length) {
    askCurrentQuestion();
  } else {
    finishAssessment();
  }
}

function loadSample() {
  els.jobDescription.value = SAMPLE_JD;
  els.resumeText.value = SAMPLE_RESUME;
  els.resumeFile.value = "";
  els.resumeFileName.textContent = "sample-resume.docx";
  els.resumeFileStatus.textContent = `${SAMPLE_RESUME.split(/\s+/).length} words loaded from the sample resume.`;
  startAnalysis();
}

async function simulateAnswers() {
  if (!state.skills.length) {
    loadSample();
    return;
  }

  if (!state.interviewStarted) {
    startInterview();
  }

  while (state.currentSkillIndex < state.skills.length) {
    const currentSkill = state.skills[state.currentSkillIndex];
    const answer = pickDemoAnswer(currentSkill, state.currentSkillIndex);
    els.candidateAnswer.value = answer;
    await submitAnswer(new Event("submit"));
  }
}

function exportReport() {
  if (!state.report) {
    addMessage("Run an assessment before exporting the report.");
    return;
  }

  els.exportBtn.textContent = "Preparing PDF...";
  els.exportBtn.disabled = true;

  const chartImage = els.skillMap.toDataURL("image/png");

  const iframe = document.createElement("iframe");
  iframe.style.position = "absolute";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "none";
  iframe.style.visibility = "hidden";
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;

  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>PrepMate-AI-Assessment</title>
        <style>
          @page { margin: 15mm; }
          body { font-family: system-ui, sans-serif; color: #000; padding: 0; margin: 0; line-height: 1.4; box-sizing: border-box; }
          h1 { font-size: 22px; margin-bottom: 8px; page-break-after: avoid; }
          h2 { font-size: 18px; color: #444; page-break-after: avoid; }
          h3 { font-size: 16px; margin-top: 18px; margin-bottom: 12px; page-break-after: avoid; }
          p { font-size: 13px; margin: 8px 0; }
          hr { border: 0; border-top: 1px solid #ddd; margin: 16px 0; }
          .plan-item { border-left: 4px solid #6d5dd3; padding-left: 14px; margin-bottom: 20px; page-break-inside: avoid; }
          .plan-item h4 { font-size: 14px; margin: 0 0 6px; }
          .plan-item a { color: #0056b3; text-decoration: underline; font-weight: bold; }
          .resource-access { font-size: 11px; color: #666; margin-left: 6px; }
          .score-card-print { page-break-inside: avoid; margin-bottom: 8px; }
        </style>
      </head>
      <body>
        <h1>PrepMate AI - Assessment Report</h1>
        <h2>Fit Score: ${els.fitScore.textContent}</h2>
        <div style="margin: 20px 0; text-align: center; page-break-inside: avoid;">
          <img src="${chartImage}" style="max-width: 100%; height: auto; border: 1px solid #ddd; border-radius: 8px;" alt="Skill Chart" />
        </div>
        <div>
          <h3 style="page-break-after: avoid;">Complete Scores</h3>
          ${state.report.map(item => `
            <div class="score-card-print">
              <p><strong>${escapeHtml(item.label)} (${escapeHtml(item.category)}):</strong> ${escapeHtml(item.score)}/5 - ${escapeHtml(item.level)}<br/><small>Resume: ${escapeHtml(trimTrailingPeriod(item.resumeEvidence))}. Answer: ${escapeHtml(trimTrailingPeriod(item.answerEvidence))}.</small></p>
              <hr/>
            </div>
          `).join('')}
        </div>
        <div>
          ${state.aiPlanData ? renderPlanFromAi(state.aiPlanData) : buildLearningPlan(state.report)}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 250);
          };
        </script>
      </body>
    </html>
  `);
  doc.close();

  setTimeout(() => {
    els.exportBtn.textContent = "Export";
    els.exportBtn.disabled = false;
    // We leave the iframe in the DOM shortly so the print dialog completes
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 60000);
  }, 1000);
}

els.analyzeBtn.addEventListener("click", startAnalysis);
els.loadSampleBtn.addEventListener("click", loadSample);
els.startInterviewBtn.addEventListener("click", startInterview);
els.declineInterviewBtn.addEventListener("click", declineInterview);
els.simulateBtn.addEventListener("click", simulateAnswers);
els.answerForm.addEventListener("submit", submitAnswer);
els.exportBtn.addEventListener("click", exportReport);
els.themeToggleBtn.addEventListener("click", toggleTheme);
els.newSessionBtn.addEventListener("click", clearSession);
els.retryGeminiBtn.addEventListener("click", startAnalysis);
els.resumeFile.addEventListener("change", (event) => handleResumeFile(event.target.files[0]));
els.clearResumeBtn.addEventListener("click", (event) => {
  event.preventDefault();
  clearResume();
});
["dragenter", "dragover"].forEach((eventName) => {
  els.resumeDrop.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.resumeDrop.classList.add("drag-over");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  els.resumeDrop.addEventListener(eventName, (event) => {
    event.preventDefault();
    els.resumeDrop.classList.remove("drag-over");
  });
});
els.resumeDrop.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  if (file) handleResumeFile(file);
});
window.addEventListener("resize", () => drawSkillMap(state.report || []));

initTheme();
setInterviewControls("idle");
if (!restoreSession()) {
  drawSkillMap([]);
}
checkBackendStatus();
