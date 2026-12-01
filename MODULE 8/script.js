// Task 1: Reverse a string and check whether it is a palindrome
function inspectPalindrome(str) {
  const sanitized = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversedStr = [...sanitized].reverse().join("");
  return { original: str, reversed: reversedStr, isPalindrome: sanitized === reversedStr };
}
console.log("Palindrome Check:", inspectPalindrome("Refer"));
console.log("Palindrome Check:", inspectPalindrome("Frontend"));

// Task 2: Count the vowels in a sentence
function countVowelsInText(text) {
  const vowelMatches = text.match(/[aeiou]/gi);
  return vowelMatches ? vowelMatches.length : 0;
}
console.log("Vowel Count:", countVowelsInText("Mastering JavaScript and React Components"));

// Task 3: Calculate a person's age from a date of birth
function computeAge(dobISO) {
  const birth = new Date(dobISO);
  const current = new Date();
  let ageYears = current.getFullYear() - birth.getFullYear();
  const monthDelta = current.getMonth() - birth.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && current.getDate() < birth.getDate())) {
    ageYears--;
  }
  return ageYears;
}
console.log("Age for 2007-03-19:", computeAge("2007-03-19"));