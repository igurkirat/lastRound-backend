import { openai } from "../config/openai.js";

export async function generateQuestionAI({
  domain,
  role,
  topic,
  difficulty,
  questionType,
  previousQuestions,
  evaluationRubric
}) {
  const systemPrompt = `
You are a senior interviewer designing high-quality interview questions.

Rules:
- Ask ONE clear interview-grade question
- Match the given difficulty
- Avoid trivia or definitions
- Focus on real-world reasoning
- Do NOT repeat or rephrase previous questions
- Do NOT ask multi-part questions
`;

  const userPrompt = `
Domain: ${domain}
Role: ${role}

Topic:
- Name: ${topic.label}
- Depth Level: ${topic.depth}

Difficulty: ${difficulty}
Question Type: ${questionType}

Previously Asked Questions:
${previousQuestions.length ? previousQuestions.join("\n") : "None"}

Evaluation Focus:
${evaluationRubric.focus.join(", ")}

Return STRICT JSON:
{
  "question": "",
  "expectedSignals": [],
  "difficultyJustification": ""
}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ]
  });

  return JSON.parse(response.choices[0].message.content);
}
