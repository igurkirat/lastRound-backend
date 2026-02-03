// In-memory skill tracking (will be replaced with DB later)
const skillScores = new Map(); // userId -> { topicId -> { score, attempts, lastUpdated } }

export function updateSkillScore(userId, topicId, contentScore, confidenceScore) {
  if (!userId || !topicId) {
    return null;
  }

  if (!skillScores.has(userId)) {
    skillScores.set(userId, new Map());
  }

  const userSkills = skillScores.get(userId);
  const overallScore = Math.round(contentScore * 0.7 + confidenceScore * 0.3);

  const existing = userSkills.get(topicId) || {
    score: 0,
    attempts: 0,
    lastUpdated: null
  };

  // Update score using weighted average (new attempt gets 30% weight)
  const newScore = Math.round(existing.score * 0.7 + overallScore * 0.3);
  const newAttempts = existing.attempts + 1;

  const updated = {
    score: newScore,
    attempts: newAttempts,
    lastUpdated: new Date().toISOString()
  };

  userSkills.set(topicId, updated);

  return {
    topicId,
    previousScore: existing.score,
    newScore,
    attempts: newAttempts,
    improvement: newScore - existing.score
  };
}

export function getSkillScore(userId, topicId) {
  if (!userId || !topicId) {
    return null;
  }

  const userSkills = skillScores.get(userId);
  if (!userSkills) {
    return null;
  }

  return userSkills.get(topicId) || null;
}

export function getAllSkills(userId) {
  if (!userId) {
    return {};
  }

  const userSkills = skillScores.get(userId);
  if (!userSkills) {
    return {};
  }

  const result = {};
  userSkills.forEach((value, topicId) => {
    result[topicId] = value;
  });

  return result;
}

