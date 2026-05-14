// Interfaces define the SHAPE of an object
// This is exactly how we'll define User, Topic, Quiz in DevPath AI

interface User {
  id: string;
  name: string;
  email: string;
  joinedAt: Date;
  streak: number;
}

interface LearningTopic {
  id: string;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  completedAt?: Date;   // the ? means this field is OPTIONAL
}

// Now TypeScript enforces the shape — missing fields = error
const user: User = {
  id: "user-001",
  name: "Adarsh Misra",
  email: "adarsh@example.com",
  joinedAt: new Date(),
  streak: 5
};

const topic: LearningTopic = {
  id: "topic-001",
  title: "TypeScript Generics",
  difficulty: "intermediate"
  // completedAt is optional so we can skip it
};

console.log(`User: ${user.name} — Streak: ${user.streak} days`);
console.log(`Topic: ${topic.title} (${topic.difficulty})`);
