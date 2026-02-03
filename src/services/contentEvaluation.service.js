import { openai } from "../config/openai.js";

export async function evaluateContent({
  domain,
  role,
  question,
  expectedSignals,
  answerText,
  difficulty
}) {
  const signalsText = expectedSignals && expectedSignals.length > 0
    ? expectedSignals.join(", ")
    : "General technical knowledge, problem-solving approach, communication clarity";

  const prompt = `
You are a senior interviewer conducting a technical interview.

Domain: ${domain}
Role: ${role}
Difficulty: ${difficulty}

Question:
${question}

Expected Signals to Look For:
${signalsText}

Candidate Answer:
${answerText}

Evaluate the candidate's answer strictly against the expected signals. Be fair but thorough.

Return STRICT JSON only (no markdown, no code blocks):
{
  "score": number (0-10),
  "strengths": array of strings,
  "gaps": array of strings,
  "reasoning": string
}
`;

  try {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }]
    });

    const content = res.choices[0].message.content;
    // Handle case where response might be wrapped in markdown code blocks
    const cleanedContent = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleanedContent);

    // Validate and normalize the response
    return {
      score: Math.max(0, Math.min(10, parsed.score || 5)),
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      gaps: Array.isArray(parsed.gaps) ? parsed.gaps : [],
      reasoning: parsed.reasoning || ""
    };
  } catch (error) {
    console.error("Error in content evaluation:", error);
    // Return a safe fallback
    return {
      score: 5,
      strengths: ["Answer provided"],
      gaps: ["Could not evaluate due to processing error"],
      reasoning: "Evaluation service encountered an error"
    };
  }
}
