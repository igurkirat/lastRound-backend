import { resolveQuestion } from "../services/questionResolver.service.js";
import { evaluateAnswer } from "../services/evaluation.service.js";

export async function getNextQuestion(req, res) {
  try {
    const {
      domain,
      role,
      topic,
      difficulty,
      previousQuestions = []
    } = req.body;

    if (!domain || !role || !topic) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["domain", "role", "topic"]
      });
    }

    const question = await resolveQuestion({
      domain,
      role,
      topic,
      difficulty: difficulty || "medium",
      questionType: "scenario",
      previousQuestions,
      evaluationRubric: {
        focus: ["Correctness", "Depth", "Trade-offs"]
      }
    });

    res.json(question);
  } catch (error) {
    console.error("Error generating question:", error);
    res.status(500).json({
      error: "Failed to generate question",
      message: error.message
    });
  }
}

export async function submitAnswer(req, res) {
  try {
    const {
      domain,
      role,
      question,
      expectedSignals,
      answerText,
      difficulty,
      audioMetrics
    } = req.body;

    // Validate required fields
    if (!domain || !role || !question || !answerText) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["domain", "role", "question", "answerText"],
        received: Object.keys(req.body)
      });
    }

    // Validate audioMetrics structure if provided
    if (audioMetrics) {
      const requiredMetrics = ["wpm", "avgPauseMs", "fillerCount", "pitchVariance"];
      const missing = requiredMetrics.filter(key => audioMetrics[key] === undefined);
      if (missing.length > 0) {
        return res.status(400).json({
          error: "Invalid audioMetrics structure",
          missing: missing,
          expected: requiredMetrics
        });
      }
    }

    const evaluation = await evaluateAnswer({
      domain,
      role,
      question,
      expectedSignals: expectedSignals || [],
      answerText,
      difficulty: difficulty || "medium",
      audioMetrics: audioMetrics || {
        wpm: 120,
        avgPauseMs: 300,
        fillerCount: 3,
        pitchVariance: "medium"
      }
    });

    res.json(evaluation);
  } catch (error) {
    console.error("Error evaluating answer:", error);
    res.status(500).json({
      error: "Failed to evaluate answer",
      message: error.message
    });
  }
}