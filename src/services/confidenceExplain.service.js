import { openai } from "../config/openai.js";

export async function explainConfidence(audioMetrics, score) {
  const prompt = `
Given these speaking metrics:
${JSON.stringify(audioMetrics)}

And a confidence score of ${score}/10,

Explain confidence level and give 2 improvement tips.
Return JSON:
{
  "level": "low | medium | high",
  "observations": [],
  "tips": []
}
`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [{ role: "user", content: prompt }]
  });

  return JSON.parse(res.choices[0].message.content);
}
