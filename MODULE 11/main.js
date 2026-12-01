import { add, subtract, multiply, divide } from "./calculator.js";

// Task 1: Merge two arrays and remove duplicates using Set
const coreTopics = ["Variables", "Functions", "Arrays"];
const advancedTopics = ["Arrays", "Closures", "Promises"];
const allUniqueTopics = [...new Set([...coreTopics, ...advancedTopics])];
console.log("Merged Unique Topics:", allUniqueTopics);

// Task 2: Store student roll numbers and names in a Map
const studentRegistry = new Map();
studentRegistry.set(801, "MOHAMED FAIZAAN B");
studentRegistry.set(326, "KarthiKeyan S");
studentRegistry.set(33, "ANTHONIKUMAR M");

studentRegistry.forEach((fullName, regId) => {
  console.log(`ID ${regId}: ${fullName}`);
});

// Using imported calculator module
console.log("Add (44 + 16):", add(44, 16));
console.log("Subtract (90 - 33):", subtract(90, 33));
console.log("Multiply (11 * 7):", multiply(11, 7));
console.log("Divide (120 / 8):", divide(120, 8));