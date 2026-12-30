# PrepMate AI

An AI-powered skill assessment and personalized learning plan agent. Given a job description and candidate resume, PrepMate AI identifies required skills, runs a conversational scenario-based assessment, scores proficiency with rubric-grounded feedback, highlights gaps, and generates a score-calibrated Growth Plan with curated resources, time estimates, and PDF export.

## Features

- **Skill Scan:** Paste any Job Description and upload a PDF, DOC, or DOCX resume (with editable text preview before analysis) or load the built-in sample.
- **Live Google Gemini + Automatic Offline Fallback:** Powered by a zero-dependency Node.js backend (`server.js`) using `gemini-3.8-flash` with a 12-second per-model timeout and automatic fallback chain (`gemini-3.8-flash` → `gemini-flash-latest` → `gemini-3.7-flash` → `gemini-3.6-flash` → `gemini-3.5-flash-lite`) plus deterministic offline heuristics.
- **Prep Chat:** Consent-gated interview flow, `"Question X of Y"` progress indicator, tailored scenario questions, transparent fallback notices, **Retry Gemini** button, and matched **Demo Answers**.
- **Skill Score & Skill Gap Map:** Weighted scoring (`35% resume evidence + 65% answer evidence`), color-coded level badges (`Strong`, `Developing`, `Gap`), canvas bar chart with horizontal guide lines and wrapped 2-line labels, and print-to-PDF report export.
- **Growth Plan:** Score-calibrated curriculum (`Beginner Foundations`, `Intermediate Applied`, `Advanced Mastery`) with focus paths, linked resources, time estimates, and proof tasks.
- **Polish & Persistence:** Light/Dark theme toggle, subtle animations (respecting `prefers-reduced-motion`), automatic `localStorage` session persistence, and a **New Session** reset button.
- **Security Hardening:** Strict static-file allowlist (blocks dotfiles such as `.env` and `.git`), safe path resolution, localhost-only CORS, and HTML/URL sanitization for AI-generated content.

## Working Prototype

This project is dependency-free and runs with a lightweight Node.js backend (`server.js`) that serves the web app and integrates with Google Gemini (with automatic offline simulation fallback).

### Local Setup

```powershell
npm start
```

Or run directly:

```powershell
node server.js
```

Open `http://localhost:8000` in a browser.

### Security Notes

- Your `GEMINI_API_KEY` stays strictly on the Node.js backend in `.env` (excluded via `.gitignore`).
- `server.js` serves only explicitly allowlisted public assets (`index.html`, `app.js`, `styles.css`, `favicon.ico`) and restricts CORS to `localhost` / `127.0.0.1`.

## Demo Flow

1. Click the sample input button, or paste a job description and upload a resume as PDF, DOC, or DOCX.
2. Review the extracted resume text in the preview box. The preview stays editable so imperfect file extraction can be corrected before scoring.
3. Analyze required skills. The agent summarizes detected role skills and asks whether the candidate wants to start the interview.
4. Start the interview, decline for later, or click **Demo Answers** for the walkthrough.
5. Complete the scenario-based questions.
6. Review skill scores, gap labels, adjacent-skill learning plan, resources, and time estimates.
7. Export the PDF report.

The app also includes a dark/light theme toggle. The selected theme is stored in the browser for the next visit.

### Resume Upload Notes

The prototype runs entirely in the browser. It attempts PDF extraction with PDF.js and DOCX extraction with Mammoth when those CDN libraries are available, then falls back to a best-effort local text extraction. Older binary `.doc` files vary a lot, so the extracted preview is intentionally editable before analysis.

## Architecture

```mermaid
flowchart LR
  A["Job Description"] --> C["Skill Extraction"]
  B["Resume File"] --> B1["Browser Text Extraction"]
  B1 --> C
  C --> D["Assessment Question Generator"]
  D --> E["Candidate Conversation"]
  E --> F["Rubric Scoring Engine"]
  B1 --> F
  F --> G["Gap Analysis"]
  G --> H["Adjacent Skill Planner"]
  H --> I["Learning Plan + Resources"]
  F --> J["Exportable Report"]
```

## AI Engine: Backend Google Gemini + Fallback Simulation

PrepMate AI runs a lightweight Node.js backend server that reads your API key securely from a `.env` file without exposing it in the browser UI.

### 1. Live Google Gemini Mode
Open [`.env`](.env) in the project root and add your API key from [Google AI Studio](https://aistudio.google.com/app/apikey):
```env
GEMINI_API_KEY=AIzaSy...
GEMINI_MODEL=gemini-3.8-flash
PORT=8000
```
- **Dynamic Skill Extraction:** Parses any arbitrary Job Description and Candidate Resume to identify exact required competencies rather than static presets.
- **Tailored Scenario Questions:** The LLM crafts questions that directly connect what the candidate built or experienced in their resume with the technical challenges required in the JD.
- **Intelligent Rubric Evaluation:** Answers are scored with nuanced criteria (Strong, Developing, Gap), noting concrete technical specifics, failure modes, and trade-offs.
- **Live Conversational Feedback:** PrepMate delivers constructive, encouraging feedback immediately after each question.
- **Personalized Growth Plans:** Produces adjacent skills, curated resources, and realistic study hours tailored to the candidate's exact gaps.

### 2. Built-in Deterministic Simulation Mode
If `GEMINI_API_KEY` is left blank in `.env`, PrepMate automatically operates in offline simulation mode:
- **Resume intake:** Uploads PDF, DOC, or DOCX resumes and converts them into reviewable text.
- **Skill extraction:** Matches job description and resume text against the built-in skill library with aliases.
- **Scoring formula:** Combined score = `35% resume evidence + 65% conversational answer evidence`.
- **Levels:** `Strong >= 4.1`, `Developing >= 3.0`, `Gap < 3.0`.

## Repository Submission Checklist

- Public GitHub repo URL
- Git username
- Project documentation in this README
- Demo video link, 3-5 minutes
- Project site URL from GitHub Pages, Netlify, or Vercel
- Share access with `hackathon@deccan.ai` before submitting

## Suggested Demo Script

See [demo-script.md](demo-script.md).

## Sample Inputs and Outputs

See [samples.md](samples.md).
