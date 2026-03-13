import { increment, reset, getCount } from "./counter.js";

const count = document.getElementById("count-display");
const incrementBtn = document.getElementById("incrementButton");
const resetBtn = document.getElementById("resetButton");
const input = document.getElementById("textInput");
const error = document.getElementById("errorMessage");
const submit = document.getElementById("submitButton");
const welcome = document.getElementById("welcomeMessage");

incrementBtn.addEventListener("click", function () {
  increment();
  count.textContent = "Current Count : " + getCount();
});

resetBtn.addEventListener("click", function () {
  reset();
  count.textContent = "Current Count : " + getCount();
});

submit.addEventListener("click", function () {
  if (input.value.length < 3) {
    error.textContent = "Error: Please enter at least 3 characters";
    error.style.color = "red";
    welcome.textContent = "";
  } else {
    welcome.textContent = "Welcome, " + input.value;
    input.value = "";
    error.textContent = "";
  }
});
