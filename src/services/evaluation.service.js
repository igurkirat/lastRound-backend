import { evaluateContent } from "./contentEvaluation.service.js";
import { scoreConfidence } from "./confidenceRules.service.js";
import { explainConfidence } from "./confidenceExplain.service.js";

export async function evaluateAnswer(payload) {
  const content = await evaluateContent(payload);

  const confidenceScore = scoreConfidence(payload.audioMetrics);
  const confidence = await explainConfidence(
    payload.audioMetrics,
    confidenceScore
  );

  return {
    contentScore: content.score,
    confidenceScore,
    strengths: content.strengths,
    gaps: content.gaps,
    confidence,
    overallScore: Math.round(
      content.score * 0.7 + confidenceScore * 0.3
    )
  };
}
