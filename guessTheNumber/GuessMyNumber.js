"use strict";

let secretNumber = Math.trunc(Math.random() * 20) + 1;
console.log(secretNumber);
let attempt = 10;
document.querySelector(".showAttempt").textContent = attempt;

document.querySelector(".checkNum").addEventListener("click", function () {
  const value = Number(document.querySelector(".input").value); // use number because input always return string

  if (value === 0) {
    // WHEN PLAYER GUESS 0 AS A NUMBER...
    document.querySelector(".Guess").textContent = "🛑 Not a Valid number!";
  } else if (value === secretNumber) {
    // WHEN PLAYER GUESS CORRECT NUMBER
    document.querySelector(".Guess").textContent =
      "🎉Hurry you Guess correct Number!";

    document.querySelector(".numResult").textContent = secretNumber;
    //ADDING CSS
    document.querySelector(".numResult").style.background = "#162a38";
    document.querySelector("body").style.background = " #60b347";
    document.querySelector("body").style.color = " black";
    document.querySelector(".numResult").style.width = "15rem";
  } else if (value !== secretNumber) {
    if (attempt > 1) {
      document.querySelector(".Guess").textContent =
        value > secretNumber ? "📈 Too High!" : "📉 Too Low!";
      attempt = attempt - 1;
      document.querySelector(".showAttempt").textContent = attempt;
    } else {
      document.querySelector(".Guess").textContent = "☠️ Game Over!";
      document.querySelector(".showAttempt").textContent = 0;
    }
  }
});

document.querySelector(".btn").addEventListener("click", function () {
  document.querySelector(".Guess").textContent =
    "Start Guessing the number... 🤔";
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  document.querySelector(".showAttempt").textContent = "10";
  document.querySelector(".numResult").textContent = "?";
  document.querySelector("input").value = "";
  document.querySelector("body").style.background = "#0f1220d3";
  document.querySelector("body").style.color = " white";
  document.querySelector(".numResult").style.width = "4rem";
});
