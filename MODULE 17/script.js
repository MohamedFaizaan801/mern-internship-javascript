// Task 1: Countdown from 5 using setInterval and stop at zero
let remaining = 5;
const countdownTimer = setInterval(() => {
  console.log("Countdown:", remaining);
  if (remaining === 0) {
    clearInterval(countdownTimer);
    console.log("Countdown complete!");
  }
  remaining--;
}, 300);

// Task 2: delay(ms) function returning a Promise
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function displayDelayedStatus() {
  await delay(220);
  console.log("Delayed message after 220ms: Hello MOHAMED FAIZAAN B!");
}
displayDelayedStatus();

// Task 3: Promise.allSettled with one failing task
const fetchAccount = Promise.resolve("Account Verified");
const fetchAnalytics = Promise.reject(new Error("Analytics Endpoint Timeout"));
const fetchMessages = Promise.resolve("5 Unread Messages");

Promise.allSettled([fetchAccount, fetchAnalytics, fetchMessages]).then((results) => {
  results.forEach((result, i) => {
    console.log(`Task ${i + 1}:`, result.status, "| Output:", result.value ?? result.reason.message);
  });
});