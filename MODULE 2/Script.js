// Task 1: Store name, age, and student status and print with types
const internName = "MOHAMED FAIZAAN B";
let internAge = 19;
const isActiveStudent = true;

console.log("Name:", internName, "| Type:", typeof internName);
console.log("Age:", internAge, "| Type:", typeof internAge);
console.log("Student Status:", isActiveStudent, "| Type:", typeof isActiveStudent);

// Task 2: Swap the values of two variables
let numOne = 34;
let numTwo = 82;
console.log("Before Swap:", { numOne, numTwo });

[numOne, numTwo] = [numTwo, numOne];
console.log("After Swap:", { numOne, numTwo });

// Task 3: Convert string "99.5" to a number and add 0.5
const tagPrice = "99.5";
const totalCost = Number(tagPrice) + 0.5;
console.log("Converted & Added Result:", totalCost);