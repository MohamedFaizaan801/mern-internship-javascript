// Task 1: Find the largest of three numbers
const n1 = 63, n2 = 97, n3 = 81;
let greatest;
if (n1 >= n2 && n1 >= n3) {
  greatest = n1;
} else if (n2 >= n1 && n2 >= n3) {
  greatest = n2;
} else {
  greatest = n3;
}
console.log(`Largest among ${n1}, ${n2}, ${n3} is:`, greatest);

// Task 2: Check whether a year is a leap year
const inputYear = 2032;
const isLeap = (inputYear % 4 === 0 && inputYear % 100 !== 0) || inputYear % 400 === 0;
console.log(`${inputYear} is a leap year:`, isLeap);

// Task 3: Simple calculator using switch
function evalCalc(left, right, symbol) {
  switch (symbol) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right !== 0 ? left / right : "Error: Cannot divide by zero";
    default:
      return "Error: Invalid operator";
  }
}
console.log("Calculator (45 - 19):", evalCalc(45, 19, "-"));
console.log("Calculator (96 / 8):", evalCalc(96, 8, "/"));