// Task 1: Create a bankAccount() closure with deposit, withdraw, and balance methods
function bankAccount(openingFunds = 0) {
  let balanceAmount = openingFunds;
  return {
    deposit(credit) {
      if (credit > 0) balanceAmount += credit;
      return balanceAmount;
    },
    withdraw(debit) {
      if (debit > 0 && debit <= balanceAmount) {
        balanceAmount -= debit;
        return balanceAmount;
      }
      return "Transaction failed: Insufficient balance";
    },
    balance() {
      return balanceAmount;
    }
  };
}

const faizaanAccount = bankAccount(3000);
faizaanAccount.deposit(1200);
faizaanAccount.withdraw(650);
console.log("Current Balance:", faizaanAccount.balance());

// Task 2: Function that can be called only once
function triggerOnce(action) {
  let hasRun = false;
  return function (...params) {
    if (!hasRun) {
      hasRun = true;
      return action(...params);
    }
    return "Action already completed";
  };
}

const bootSession = triggerOnce(() => "Session booted successfully!");
console.log(bootSession());
console.log(bootSession());

// Task 3: Compare setTimeout loop with var vs let
for (var m = 1; m <= 3; m++) {
  setTimeout(() => console.log("var loop m:", m), 50);
}

for (let n = 1; n <= 3; n++) {
  setTimeout(() => console.log("let loop n:", n), 100);
}