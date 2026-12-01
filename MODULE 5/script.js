// Task 1: Print multiplication table of 7
console.log("Multiplication Table of 7:");
for (let step = 1; step <= 10; step++) {
  console.log(`7 x ${step} = ${7 * step}`);
}

// Task 2: Find the sum of numbers from 1 to 100
let cumulativeSum = 0;
for (let val = 1; val <= 100; val++) {
  cumulativeSum += val;
}
console.log("Sum from 1 to 100:", cumulativeSum);

// Task 3: Print a centred pyramid pattern of 5 rows
console.log("Centred Pyramid (5 rows):");
const levels = 5;
for (let line = 1; line <= levels; line++) {
  const indent = " ".repeat(levels - line);
  const blocks = "*".repeat(2 * line - 1);
  console.log(indent + blocks);
}