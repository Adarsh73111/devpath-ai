interface Topic {
  title: string;
  score: number;
  completed: boolean;
}

// Typed array — every item must match the interface
const studiedTopics: Topic[] = [
  { title: "TypeScript Types", score: 90, completed: true },
  { title: "Interfaces", score: 85, completed: true },
  { title: "Async/Await", score: 0, completed: false },
];

// filter — get only completed topics
const completed = studiedTopics.filter(t => t.completed);

// map — transform each item
const titles = studiedTopics.map(t => t.title);

// find — get one specific item
const asyncTopic = studiedTopics.find(t => t.title === "Async/Await");

// reduce — calculate average score of completed topics
const avgScore = completed.reduce((sum, t) => sum + t.score, 0) / completed.length;

console.log(`All topics: ${titles.join(", ")}`);
console.log(`Completed: ${completed.length}/${studiedTopics.length}`);
console.log(`Average score: ${avgScore}%`);
console.log(`Async topic completed: ${asyncTopic?.completed}`);
