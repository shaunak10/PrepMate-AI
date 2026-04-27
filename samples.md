# Sample Inputs and Outputs

## Sample Job Description

```text
AI Product Engineer Intern

We are looking for a builder who can prototype an AI-powered assessment agent. Required skills: Python, JavaScript/React, SQL, Machine Learning, LLM applications, and clear communication. The candidate should be able to parse resumes, design scoring rubrics, build a small web app, deploy it, and explain model limitations to stakeholders. Bonus: cloud deployment with Docker or serverless hosting.
```

## Sample Resume File Content

Use this text in a PDF, DOC, or DOCX resume for the upload flow, or click the sample button in the prototype.

```text
Shaunak Sharma

Projects:
- Built a React dashboard for college placement analytics with charts and API calls.
- Created Python scripts using pandas to clean CSV files and generate weekly reports.
- Completed coursework in DBMS and wrote SQL joins, aggregations, and subqueries.
- Experimented with OpenAI prompts for summarizing resumes, but no formal RAG or evaluation pipeline yet.
- Presented project demos to faculty and documented setup steps.

Skills: Python, pandas, JavaScript, React, SQL, Git, HTML, CSS, communication.
```

## Example Conversational Assessment

```text
Agent: Skill 1/7: Python. Describe a Python project where you had to process messy data or automate a workflow. What libraries did you choose, and how did you handle errors or edge cases?

Candidate: I used pandas dataframes to clean CSV files, validate missing values, and generate weekly reports. I added try/except blocks around file parsing and logged rows that failed validation.

Agent: Skill 4/7: Machine Learning. Walk through how you would train and evaluate a model for candidate-job fit prediction. Include features, validation strategy, metrics, and failure cases.

Candidate: I understand train/test splits and basic metrics. For job fit I would start with resume features and labels, use precision and recall, and watch for bias, but I have not shipped a full ML model.
```

## Example Output Summary

```json
{
  "fitScore": "68% fit",
  "skills": [
    {
      "label": "Python",
      "category": "Programming",
      "score": 4.4,
      "level": "Strong"
    },
    {
      "label": "SQL",
      "category": "Data",
      "score": 4.1,
      "level": "Strong"
    },
    {
      "label": "Machine Learning",
      "category": "AI",
      "score": 2.9,
      "level": "Gap"
    },
    {
      "label": "LLM Applications",
      "category": "AI",
      "score": 3.5,
      "level": "Developing"
    }
  ],
  "learningPlan": [
    {
      "skill": "Machine Learning",
      "timeEstimate": "16-20 hours",
      "adjacentSkills": ["Python", "Statistics", "Feature Engineering"],
      "resources": [
        "Google Machine Learning Crash Course",
        "scikit-learn tutorials: model evaluation"
      ],
      "proofTask": "Build a small candidate-job fit classifier with documented metrics and limitations."
    },
    {
      "skill": "LLM Applications",
      "timeEstimate": "7-11 hours",
      "adjacentSkills": ["APIs", "Prompt Evaluation", "Vector Search"],
      "resources": [
        "OpenAI cookbook: evaluation and structured outputs",
        "Pinecone or Weaviate RAG learning guides"
      ],
      "proofTask": "Add a rubric-grounded JSON scoring prompt and compare it against the deterministic baseline."
    }
  ]
}
```
