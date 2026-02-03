import { generateQuestionAI } from "./questionGenerator.service.js";
import { getCuratedQuestion } from "./questionBank.service.js";

export async function resolveQuestion(params) {
  const curated = getCuratedQuestion(params.topic.id, params.difficulty);

  if (curated) {
    return {
      question: curated,
      expectedSignals: [],
      source: "curated"
    };
  }

  const aiQuestion = await generateQuestionAI(params);

  return {
    ...aiQuestion,
    source: "ai"
  };
}
