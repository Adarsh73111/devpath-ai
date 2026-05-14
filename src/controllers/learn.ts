import { Request, Response } from "express";
import { explainTopic, generateQuiz, suggestNextTopics } from "../services/ai";
import { sendSuccess, sendError } from "../utils/response";

export const learnTopic = async (req: Request, res: Response): Promise<void> => {
  try {
    const { topic, difficulty = "beginner" } = req.body;
    const userId = (req as any).userId;

    if (!topic) {
      sendError(res, "Topic is required");
      return;
    }

    console.log(`🧠 Generating explanation for: "${topic}" (${difficulty})`);
    const session = await explainTopic(userId, topic, difficulty);
    sendSuccess(res, session, `Here's your explanation of ${topic}!`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI request failed";
    sendError(res, message, 500);
  }
};

export const getQuiz = async (req: Request, res: Response): Promise<void> => {
  try {
    const { topic } = req.body;

    if (!topic) {
      sendError(res, "Topic is required");
      return;
    }

    console.log(`📝 Generating quiz for: "${topic}"`);
    const questions = await generateQuiz(topic);
    sendSuccess(res, { topic, questions }, `Quiz on ${topic} ready!`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Quiz generation failed";
    sendError(res, message, 500);
  }
};

export const getSuggestions = async (req: Request, res: Response): Promise<void> => {
  try {
    const { studiedTopics } = req.body;

    if (!studiedTopics || !Array.isArray(studiedTopics)) {
      sendError(res, "studiedTopics array is required");
      return;
    }

    console.log(`💡 Generating suggestions based on: ${studiedTopics.join(", ")}`);
    const suggestions = await suggestNextTopics(studiedTopics);
    sendSuccess(res, { suggestions }, "Here's what you should learn next!");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Suggestions failed";
    sendError(res, message, 500);
  }
};
