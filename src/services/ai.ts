import Groq from "groq-sdk";
import { LearningSession, QuizQuestion } from "../models/types";
import { v4 as uuidv4 } from "uuid";

const getClient = () => {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY not set in environment");
  return new Groq({ apiKey: key });
};

const askAI = async (prompt: string): Promise<string> => {
  const client = getClient();
  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 2000
  });
  return response.choices[0]?.message?.content || "";
};

export const explainTopic = async (
  userId: string,
  topic: string,
  difficulty: "beginner" | "intermediate" | "advanced" = "beginner"
): Promise<LearningSession> => {
  const prompt = `
You are DevPath AI, a personal tutor for developers.
Explain "${topic}" for a ${difficulty} developer.
Respond in this EXACT JSON format, no markdown, no backticks:
{
  "explanation": "A clear thorough explanation (at least 4-5 sentences)",
  "analogy": "A real world analogy that makes this concept click",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "codeExamples": ["code example 1 as a string", "code example 2 as a string"]
}
`;

  const text = await askAI(prompt);
  let parsed;
  try {
    parsed = JSON.parse(text.trim());
  } catch {
    parsed = { explanation: text, analogy: "", keyPoints: [], codeExamples: [] };
  }

  return {
    id: uuidv4(),
    userId,
    topic,
    difficulty,
    explanation: parsed.explanation,
    codeExamples: parsed.codeExamples || [],
    createdAt: new Date().toISOString()
  };
};

export const generateQuiz = async (topic: string): Promise<QuizQuestion[]> => {
  const prompt = `
Generate exactly 5 multiple choice questions about "${topic}" for developers.
Respond in this EXACT JSON format, no markdown, no backticks:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0
  }
]
correctIndex is 0-based (0 = first option is correct).
`;

  const text = await askAI(prompt);
  try {
    const parsed = JSON.parse(text.trim());
    return parsed.map((q: QuizQuestion) => ({
      id: uuidv4(),
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex
    }));
  } catch {
    throw new Error("Failed to parse quiz from AI");
  }
};

export const suggestNextTopics = async (studiedTopics: string[]): Promise<string[]> => {
  const prompt = `
A developer has studied: ${studiedTopics.join(", ")}.
Suggest exactly 3 topics they should learn next, in order of importance.
Respond in this EXACT JSON format, no markdown, no backticks:
["Topic 1", "Topic 2", "Topic 3"]
`;

  const text = await askAI(prompt);
  try {
    return JSON.parse(text.trim());
  } catch {
    return ["TypeScript Generics", "Async/Await Patterns", "REST API Design"];
  }
};
