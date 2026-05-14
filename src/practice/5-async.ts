// This is THE most important pattern in DevPath AI
// Every AI API call, every database read/write uses async/await

interface AIResponse {
  topic: string;
  explanation: string;
  timeMs: number;
}

// Simulates calling the Claude AI API (we'll do the real thing in Phase 3)
const fetchAIExplanation = async (topic: string): Promise<AIResponse> => {
  console.log(`Calling AI for: "${topic}"...`);

  // Simulates network delay (like a real API call)
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    topic,
    explanation: `${topic} is a core concept every developer must know.`,
    timeMs: 1000
  };
};

// Always wrap async calls in try/catch — APIs can fail
const main = async (): Promise<void> => {
  try {
    const result = await fetchAIExplanation("TypeScript Generics");
    console.log(`Topic: ${result.topic}`);
    console.log(`Explanation: ${result.explanation}`);
    console.log(`Response time: ${result.timeMs}ms`);
  } catch (error) {
    console.error("AI call failed:", error);
  }
};

main();
