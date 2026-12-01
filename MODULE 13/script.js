"use strict";

// Custom ValidationError class
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Task 1: Safe divide function throwing an error for division by zero
function safeDivide(dividend, divisor) {
  if (divisor === 0) {
    throw new Error("Division by zero is invalid");
  }
  return dividend / divisor;
}

try {
  console.log("72 / 8 =", safeDivide(72, 8));
  console.log("25 / 0 =", safeDivide(25, 0));
} catch (err) {
  console.log(`${err.name}: ${err.message}`);
}

// Task 2: Validate an email string and throw ValidationError if no @ symbol
function checkEmailFormat(emailInput) {
  if (typeof emailInput !== "string" || !emailInput.includes("@")) {
    throw new ValidationError(`Email missing '@' symbol: "${emailInput}"`);
  }
  return `Valid email: ${emailInput}`;
}

try {
  console.log(checkEmailFormat("faizaan.b@sairam.edu.in"));
  console.log(checkEmailFormat("faizaan.b.sairam.edu.in"));
} catch (err) {
  console.log(`${err.name}: ${err.message}`);
}

// Task 3: Loop trace with debugging log
let total = 0;
for (let count = 1; count <= 4; count++) {
  total += count * 4;
  // debugger; // Uncomment in browser DevTools to inspect step-by-step
  console.log(`Step ${count} -> total: ${total}`);
}