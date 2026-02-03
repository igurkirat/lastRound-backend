import express from "express";
import { getNextQuestion, submitAnswer } from "../controllers/interview.controller.js";

const router = express.Router();

router.post("/question", getNextQuestion);
router.post("/answer", submitAnswer);

export default router;
