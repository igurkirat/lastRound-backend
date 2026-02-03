import { openai } from "../config/openai.js";

export async function explainConfidence(audioMetrics, score) {
  const prompt = `
Given these speaking metrics:
${JSON.stringify(audioMetrics)}

And a confidence score of ${score}/10,

Explain the confidence level and provide 2 actionable improvement tips.

Return STRICT JSON only (no markdown, no code blocks):
{
  "level": "low | medium | high",
  "observations": array of strings,
  "tips": array of strings (exactly 2)
}
`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }]
    });

    const content = res.choices[0].message.content;
    // Handle case where response might be wrapped in markdown code blocks
    const cleanedContent = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleanedContent);

    // Validate and normalize the response
    return {
      level: ["low", "medium", "high"].includes(parsed.level) ? parsed.level : "medium",
      observations: Array.isArray(parsed.observations) ? parsed.observations : [],
      tips: Array.isArray(parsed.tips) ? parsed.tips.slice(0, 2) : []
    };
  } catch (error) {
    console.error("Error in confidence explanation:", error);
    // Return a safe fallback
    return {
      level: score >= 7 ? "high" : score >= 4 ? "medium" : "low",
      observations: ["Could not analyze audio metrics"],
      tips: ["Practice speaking at a steady pace", "Reduce filler words"]
    };
  }
}
