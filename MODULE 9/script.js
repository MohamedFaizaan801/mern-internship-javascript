// Task 1: Find the second largest number in an array
function getSecondMax(list) {
  const uniqueDesc = [...new Set(list)].sort((a, b) => b - a);
  return uniqueDesc[1] ?? null;
}
console.log("Second Largest:", getSecondMax([27, 95, 64, 95, 78, 41]));

// Task 2: Remove duplicate values from an array
const modulesList = ["git", "tailwind", "dom", "git", "fetch", "dom", "es6"];
const cleanModules = [...new Set(modulesList)];
console.log("Unique Modules:", cleanModules);

// Task 3: Print names of students scoring above 60
const classScores = [
  { name: "Faizaan", score: 91 },
  { name: "Rakesh", score: 55 },
  { name: "Ananya", score: 85 },
  { name: "Dinesh", score: 60 },
  { name: "Pooja", score: 74 }
];

const topStudents = classScores
  .filter((entry) => entry.score > 60)
  .map((entry) => entry.name);

console.log("Students scoring above 60:", topStudents);