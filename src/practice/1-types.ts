// In JavaScript you'd write: let name = "Adarsh"
// In TypeScript you DECLARE the type — this prevents bugs

let studentName: string = "Adarsh";
let age: number = 21;
let isLearning: boolean = true;

// TypeScript catches mistakes BEFORE running the code
// Try changing age = "twenty" and see what happens

// Union types — a variable can be one of multiple types
let score: number | null = null;   // no score yet
score = 95;                         // now it has a value

// The special "any" type — avoid this, defeats TypeScript's purpose
// let anything: any = "bad practice";

console.log(`Student: ${studentName}, Age: ${age}, Learning: ${isLearning}`);
console.log(`Score: ${score}`);
