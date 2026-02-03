import { resolveQuestion } from "../services/questionResolver.service.js";
import { evaluateAnswer } from "../services/evaluation.service.js";

export async function getNextQuestion(req, res) {
  const {
    domain,
    role,
    topic,
    difficulty,
    previousQuestions
  } = req.body;

  const question = await resolveQuestion({
    domain,
    role,
    topic,
    difficulty,
    questionType: "scenario",
    previousQuestions,
    evaluationRubric: {
      focus: ["Correctness", "Depth", "Trade-offs"]
    }
  });

  res.json(question);
}


export async function submitAnswer(req, res) {
    const evaluation = await evaluateAnswer(req.body);
    res.json(evaluation);
  }