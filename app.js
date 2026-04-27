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

let state = {
  skills: [],
  currentSkillIndex: 0,
  responses: [],
  report: null,
  interviewStarted: false,
  awaitingInterviewConsent: false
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
  fitScore: document.getElementById("fitScore")
};

const CDN = {
  mammoth: "https://unpkg.com/mammoth@1.7.2/mammoth.browser.min.js",
  pdfjs: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"
};

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  els.themeToggleBtn.textContent = theme === "dark" ? "Light" : "Dark";
  localStorage.setItem("skillpath-theme", theme);
  drawSkillMap(state.report || []);
}

function initTheme() {
  const saved = localStorage.getItem("skillpath-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
}

function toggleTheme() {
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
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
  const matchedAliases = skill.aliases.filter((alias) => normalized.includes(alias));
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
  const keywordHits = skill.keywords.filter((keyword) => normalized.includes(keyword));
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

function addMessage(text, type = "agent") {
  const node = document.createElement("div");
  node.className = `message ${type}`;
  node.textContent = text;
  els.chatLog.appendChild(node);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
}

function askCurrentQuestion() {
  const skill = state.skills[state.currentSkillIndex];
  if (!skill) {
    finishAssessment();
    return;
  }
  addMessage(`Skill ${state.currentSkillIndex + 1}/${state.skills.length}: ${skill.label}. ${skill.question}`);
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

  report.forEach((item) => {
    const card = template.content.cloneNode(true);
    card.querySelector("h3").textContent = item.label;
    card.querySelector(".skill-meta").textContent = `${item.category} | ${item.level} | ${item.score}/5`;
    const meter = card.querySelector(".meter span");
    meter.style.width = `${(item.score / 5) * 100}%`;
    if (item.score < 3) meter.classList.add("low");
    else if (item.score < 4.1) meter.classList.add("mid");
    card.querySelector(".score-note").textContent = `Resume: ${item.resumeEvidence}. Answer: ${item.answerEvidence}.`;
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
    const adjacent = item.adjacent.join(", ");
    const resources = item.resources
      .map(([title, source, time, url, access]) => `<li><strong>${title}:</strong> <a href="${url}" target="_blank" rel="noopener noreferrer">${source}</a> <span class="resource-access">${access}</span> (${time})</li>`)
      .join("");
    return `<div class="plan-item">
      <h4>${item.label} | ${hours}-${hours + 4} hours</h4>
      <p>Focus path: use adjacent strengths in ${adjacent} to close the gap from ${item.score}/5 to interview-ready proficiency.</p>
      <ul>${resources}<li><strong>Proof task:</strong> add a small portfolio artifact that demonstrates ${item.label} in the context of this role.</li></ul>
    </div>`;
  });

  return `<h3>Learning Plan</h3>${planItems.join("")}`;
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
  canvas.height = Math.floor(180 * ratio);
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, rect.width, 180);

  ctx.fillStyle = field;
  ctx.fillRect(0, 0, rect.width, 180);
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

  const gap = (rect.width - 60) / Math.max(1, report.length - 1);
  report.forEach((item, index) => {
    const x = 30 + gap * index;
    const y = 142 - item.score * 24;
    const color = item.score >= 4.1 ? green : item.score >= 3 ? amber : red;

    if (index > 0) {
      const prev = report[index - 1];
      const px = 30 + gap * (index - 1);
      const py = 142 - prev.score * 24;
      ctx.strokeStyle = line;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = ink;
    ctx.font = "12px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(item.label.split(" ")[0], x, 164);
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

function finishAssessment() {
  const resume = els.resumeText.value;
  const report = state.skills.map((skill, index) => {
    const resumeResult = resumeSignal(skill, resume);
    const answerResult = answerSignal(skill, state.responses[index] || "");
    const score = combinedScore(resumeResult.score, answerResult.score);
    return {
      ...skill,
      score,
      level: levelFor(score),
      resumeEvidence: resumeResult.evidence,
      answerEvidence: answerResult.evidence,
      answer: state.responses[index] || ""
    };
  });

  state.report = report;
  renderScoreCards(report);
  els.learningPlan.innerHTML = buildLearningPlan(report);
  drawSkillMap(report);
  updateSummary(report);
  addMessage("Assessment complete. I generated the proficiency scores, gap analysis, and a personalized adjacent-skill learning plan.");
  state.interviewStarted = false;
  state.awaitingInterviewConsent = false;
  setInterviewControls("idle");
}

function startAnalysis() {
  const jd = els.jobDescription.value.trim();
  const resume = els.resumeText.value.trim();
  if (!jd || !resume) {
    addMessage("Please add a job description and upload a resume file first. If extraction is imperfect, review the resume preview before analysis.");
    return;
  }

  const required = inferRequiredSkills(jd);
  const resumeSkills = detectSkills(resume);
  state = {
    skills: required,
    currentSkillIndex: 0,
    responses: [],
    report: null,
    interviewStarted: false,
    awaitingInterviewConsent: true
  };

  els.chatLog.innerHTML = "";
  addMessage(
    `I found ${required.length} required skills: ${required.map((skill) => skill.label).join(", ")}. Resume already signals: ${
      resumeSkills.length ? resumeSkills.map((skill) => skill.label).join(", ") : "none of the required skills"
    }. Do you want to start the interview now?`
  );
  addMessage("If you start, I will ask one scenario question per skill. If not, I will keep the detected skill set ready and wait.");
  els.scoreCards.innerHTML = "";
  els.learningPlan.innerHTML = "";
  drawSkillMap([]);
  updateSummary([]);
  setInterviewControls("awaiting");
  document.querySelector(".agent-pane").scrollIntoView({ behavior: "smooth", block: "start" });
}

function submitAnswer(event) {
  event.preventDefault();
  const answer = els.candidateAnswer.value.trim();
  if (!answer) return;
  addMessage(answer, "candidate");
  state.responses.push(answer);
  state.currentSkillIndex += 1;
  askCurrentQuestion();
}

function loadSample() {
  els.jobDescription.value = SAMPLE_JD;
  els.resumeText.value = SAMPLE_RESUME;
  els.resumeFile.value = "";
  els.resumeFileName.textContent = "sample-resume.docx";
  els.resumeFileStatus.textContent = `${SAMPLE_RESUME.split(/\s+/).length} words loaded from the sample resume.`;
  startAnalysis();
}

function simulateAnswers() {
  if (!state.skills.length) {
    loadSample();
  }

  if (!state.interviewStarted) {
    startInterview();
  }

  while (state.currentSkillIndex < state.skills.length) {
    const answer = DEMO_ANSWERS[state.currentSkillIndex] || DEMO_ANSWERS[DEMO_ANSWERS.length - 1];
    addMessage(answer, "candidate");
    state.responses.push(answer);
    state.currentSkillIndex += 1;
    if (state.currentSkillIndex < state.skills.length) askCurrentQuestion();
  }
  finishAssessment();
}

function exportReport() {
  if (!state.report) {
    addMessage("Run an assessment before exporting the report.");
    return;
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    fitScore: els.fitScore.textContent,
    skills: state.report.map(({ label, category, score, level, resumeEvidence, answerEvidence, answer, resources }) => ({
      label,
      category,
      score,
      level,
      resumeEvidence,
      answerEvidence,
      answer,
      resources: resources.map(([title, source, time, url, access]) => ({ title, source, time, url, access }))
    }))
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "skillpath-assessment-report.json";
  link.click();
  URL.revokeObjectURL(url);
}

els.analyzeBtn.addEventListener("click", startAnalysis);
els.loadSampleBtn.addEventListener("click", loadSample);
els.startInterviewBtn.addEventListener("click", startInterview);
els.declineInterviewBtn.addEventListener("click", declineInterview);
els.simulateBtn.addEventListener("click", simulateAnswers);
els.answerForm.addEventListener("submit", submitAnswer);
els.exportBtn.addEventListener("click", exportReport);
els.themeToggleBtn.addEventListener("click", toggleTheme);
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
drawSkillMap([]);
