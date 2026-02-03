import { evaluateContent } from "./contentEvaluation.service.js";
import { scoreConfidence } from "./confidenceRules.service.js";
import { explainConfidence } from "./confidenceExplain.service.js";
import { updateSkillScore } from "./skillTracking.service.js";

export async function evaluateAnswer(payload) {
  const {
    userId,
    topicId,
    domain,
    role,
    question,
    expectedSignals,
    answerText,
    difficulty,
    audioMetrics
  } = payload;

  // Evaluate content
  const content = await evaluateContent({
    domain,
    role,
    question,
    expectedSignals,
    answerText,
    difficulty
  });

  // Score confidence from audio metrics
  const confidenceScore = scoreConfidence(audioMetrics);
  
  // Get confidence explanation
  const confidence = await explainConfidence(
    audioMetrics,
    confidenceScore
  );

  // Calculate overall score
  const overallScore = Math.round(
    content.score * 0.7 + confidenceScore * 0.3
  );

  // Update skill tracking (if userId and topicId provided)
  let skillUpdate = null;
  if (userId && topicId) {
    skillUpdate = updateSkillScore(userId, topicId, content.score, confidenceScore);
  }

  return {
    contentScore: content.score,
    confidenceScore,
    overallScore,
    strengths: content.strengths,
    gaps: content.gaps,
    reasoning: content.reasoning,
    confidence,
    skillUpdate
  };
}
