// Task 1: Function returning true if a number is prime
function verifyPrime(candidate) {
  if (candidate <= 1) return false;
  for (let factor = 2; factor <= Math.sqrt(candidate); factor++) {
    if (candidate % factor === 0) return false;
  }
  return true;
}
console.log("Is 41 prime?:", verifyPrime(41));
console.log("Is 39 prime?:", verifyPrime(39));

// Task 2: Arrow function returning the largest of any number of arguments
const highestValue = (...items) => Math.max(...items);
console.log("Largest argument:", highestValue(14, 79, 135, 62, 91));

// Task 3: Print the nth Fibonacci number using recursion
function fibonacciTerm(n) {
  if (n <= 1) return n;
  return fibonacciTerm(n - 1) + fibonacciTerm(n - 2);
}
console.log("10th Fibonacci number:", fibonacciTerm(10));