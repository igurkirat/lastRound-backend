import { openai } from "../config/openai.js";

export async function evaluateContent({
  domain,
  role,
  question,
  expectedSignals,
  answerText,
  difficulty
}) {
  const prompt = `
You are a senior interviewer.

Domain: ${domain}
Role: ${role}
Difficulty: ${difficulty}

Question:
${question}

Expected Signals:
${expectedSignals.join(", ")}

Candidate Answer:
${answerText}

Evaluate strictly against the expected signals.

Return STRICT JSON:
{
  "score": number (0-10),
  "strengths": [],
  "gaps": [],
  "reasoning": ""
}
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.3,
    messages: [{ role: "user", content: prompt }]
  });

  return JSON.parse(res.choices[0].message.content);
}
