// Every function parameter AND return value has a type

function greetStudent(name: string, topic: string): string {
  return `Hey ${name}! Ready to learn ${topic} today?`;
}

// Arrow function with types — we'll use these everywhere
const calculateScore = (correct: number, total: number): number => {
  return Math.round((correct / total) * 100);
};

// Optional parameter with default value
const generateMessage = (topic: string, level: string = "beginner"): string => {
  return `Generating ${level} explanation for: ${topic}`;
};

// Function that returns nothing uses void
const logProgress = (topic: string, score: number): void => {
  console.log(`[Progress] ${topic}: ${score}%`);
};

console.log(greetStudent("Adarsh", "TypeScript"));
console.log(`Score: ${calculateScore(8, 10)}%`);
console.log(generateMessage("Async/Await"));
console.log(generateMessage("Generics", "advanced"));
logProgress("TypeScript Basics", 80);
