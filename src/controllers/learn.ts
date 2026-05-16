import { Request, Response } from "express";
import { explainTopic, generateQuiz, suggestNextTopics } from "../services/ai";
import { sendSuccess, sendError } from "../utils/response";
import { dynamoDB, TABLES } from "../config/database";
import { PutCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";

export const learnTopic = async (req: Request, res: Response): Promise<void> => {
  try {
    const { topic, difficulty = "beginner" } = req.body;
    const userId = (req as any).userId || "anonymous";

    if (!topic) {
      sendError(res, "Topic is required");
      return;
    }

    console.log(`🧠 Generating explanation for: "${topic}" (${difficulty})`);
    const session = await explainTopic(userId, topic, difficulty);

    // Save session to DynamoDB
    await dynamoDB.send(new PutCommand({
      TableName: TABLES.SESSIONS,
      Item: session
    }));

    // Update user progress
    if (userId !== "anonymous") {
      await dynamoDB.send(new UpdateCommand({
        TableName: TABLES.PROGRESS,
        Key: { userId },
        UpdateExpression: "SET topicsStudied = list_append(if_not_exists(topicsStudied, :empty), :topic), lastActiveAt = :now",
        ExpressionAttributeValues: {
          ":topic": [topic],
          ":empty": [],
          ":now": new Date().toISOString()
        }
      }));
    }

    sendSuccess(res, session, `Here's your explanation of ${topic}!`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI request failed";
    sendError(res, message, 500);
  }
};

export const getQuiz = async (req: Request, res: Response): Promise<void> => {
  try {
    const { topic } = req.body;
    const userId = (req as any).userId || "anonymous";

    if (!topic) {
      sendError(res, "Topic is required");
      return;
    }

    console.log(`📝 Generating quiz for: "${topic}"`);
    const questions = await generateQuiz(topic);

    // Save quiz to DynamoDB
    if (userId !== "anonymous") {
      await dynamoDB.send(new UpdateCommand({
        TableName: TABLES.PROGRESS,
        Key: { userId },
        UpdateExpression: "ADD totalQuizzes :one SET lastActiveAt = :now",
        ExpressionAttributeValues: {
          ":one": 1,
          ":now": new Date().toISOString()
        }
      }));
    }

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

export const getUserProgress = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).userId;

    const result = await dynamoDB.send(new QueryCommand({
      TableName: TABLES.PROGRESS,
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId }
    }));

    const progress = result.Items?.[0] || {
      userId,
      topicsStudied: [],
      totalQuizzes: 0,
      lastActiveAt: new Date().toISOString()
    };

    sendSuccess(res, progress, "Progress loaded!");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load progress";
    sendError(res, message, 500);
  }
};
