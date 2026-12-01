// Task 1: Create a book object with a method that returns a summary
const handbook = {
  title: "Designing Data-Intensive Applications",
  author: "Martin Kleppmann",
  pages: 616,
  getSummary() {
    return `"${this.title}" by ${this.author} (${this.pages} pages)`;
  }
};
console.log("Book Summary:", handbook.getSummary());

// Task 2: Count how often each character appears in a word using an object
function charOccurrences(word) {
  const tally = {};
  for (const char of word.toLowerCase()) {
    tally[char] = (tally[char] || 0) + 1;
  }
  return tally;
}
console.log("Character Frequency ('internship'):", charOccurrences("internship"));

// Task 3: Group an array of employees by department
const teamMembers = [
  { name: "Faizaan", dept: "FullStack" },
  { name: "Lavanya", dept: "Product" },
  { name: "Gokul", dept: "FullStack" },
  { name: "Swathi", dept: "DevOps" },
  { name: "Harish", dept: "Product" }
];

const departmentGroups = teamMembers.reduce((acc, person) => {
  if (!acc[person.dept]) acc[person.dept] = [];
  acc[person.dept].push(person.name);
  return acc;
}, {});

console.log("Grouped Employees:", departmentGroups);