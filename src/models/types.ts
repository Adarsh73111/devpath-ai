// ─── User ────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  streak: number;
  totalSessionsCount: number;
}

// ─── Learning Session ────────────────────────────────────
export interface LearningSession {
  id: string;
  userId: string;
  topic: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  explanation: string;
  codeExamples: string[];
  createdAt: string;
}

// ─── Quiz ────────────────────────────────────────────────
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface QuizResult {
  id: string;
  userId: string;
  topic: string;
  questions: QuizQuestion[];
  userAnswers: number[];
  score: number;
  completedAt: string;
}

// ─── Progress ────────────────────────────────────────────
export interface Progress {
  userId: string;
  topicsStudied: string[];
  quizScores: Record<string, number>;
  weeklyGoal: number;
  currentWeekCount: number;
  lastActiveAt: string;
}

// ─── API Request/Response shapes ─────────────────────────
export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, "passwordHash">;
}

export interface LearnRequest {
  topic: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
