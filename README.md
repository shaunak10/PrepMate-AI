# Catalyst SkillPath Agent

An AI-inspired skill assessment prototype for the Catalyst problem statement: given a job description and candidate resume, the agent identifies required skills, asks focused conversational assessment questions, scores proficiency, highlights gaps, and generates a personalized learning plan with adjacent skills, curated resources, and time estimates.

## Working Prototype

This project is dependency-free and runs as a static web app.

### Local Setup

```powershell
cd C:\Users\Shaunak\Documents\Codex\2026-04-27\problem-statement-for-catalyst-ai-powered
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

You can also open `index.html` directly, but the local server is closer to how it behaves when deployed.

### Deploy

Use any static host:

- GitHub Pages: publish the repository root.
- Netlify: drag/drop the folder or connect the GitHub repo.
- Vercel: import the repo as a static project.

## Demo Flow

1. Click the sample input button, or paste a job description and upload a resume as PDF, DOC, or DOCX.
2. Review the extracted resume text in the preview box. The preview stays editable so imperfect file extraction can be corrected before scoring.
3. Analyze required skills. The agent summarizes detected role skills and asks whether the candidate wants to start the interview.
4. Start the interview, decline for later, or click **Demo Answers** for the walkthrough.
5. Complete the scenario-based questions.
6. Review skill scores, gap labels, adjacent-skill learning plan, resources, and time estimates.
7. Export the JSON report.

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

## Scoring Logic

The prototype uses transparent deterministic scoring so judges can inspect the logic without needing paid API keys.

- **Resume intake:** uploads PDF, DOC, or DOCX resumes and converts them into reviewable text.
- **Skill extraction:** matches job description and resume text against a skill library with aliases.
- **Resume signal:** rewards direct mentions of a skill and project evidence such as built, created, deployed, implemented, or presented.
- **Answer signal:** asks one applied scenario question per required skill, then scores answer specificity using skill keywords, concrete experience signals, and uncertainty language.
- **Combined score:** `35% resume evidence + 65% conversational answer evidence`.
- **Levels:** `Strong >= 4.1`, `Developing >= 3.0`, `Gap < 3.0`.
- **Learning plan:** prioritizes gaps and developing skills, recommends adjacent skills, linked online courses/resources, and estimated completion time.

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
