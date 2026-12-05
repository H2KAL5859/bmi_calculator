"use strict";

const form = document.querySelector("#bmi-form");
const weightInput = document.querySelector("#weight");
const heightInput = document.querySelector("#height");
const errorMessage = document.querySelector("#form-error");
const resultCard = document.querySelector("#result-card");
const bmiScore = document.querySelector("#bmi-score");
const categoryBadge = document.querySelector("#category-badge");
const healthTip = document.querySelector("#health-tip");

const categories = [
  {
    name: "Underweight",
    className: "underweight",
    upperBound: 18.5,
    tip: "A lower BMI can have many causes. Consider checking in with a healthcare professional about what is right for you.",
  },
  {
    name: "Normal",
    className: "normal",
    upperBound: 25,
    tip: "This falls within the standard healthy adult BMI range. Keep supporting your wellbeing with habits that work for you.",
  },
  {
    name: "Overweight",
    className: "overweight",
    upperBound: 30,
    tip: "BMI is only one part of the picture. A healthcare professional can help interpret this result in the context of your health.",
  },
  {
    name: "Obese",
    className: "obese",
    upperBound: Number.POSITIVE_INFINITY,
    tip: "BMI is a screening measure, not a diagnosis. A healthcare professional can offer supportive, personalized guidance.",
  },
];

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  resultCard.hidden = true;
}

function getCategory(bmi) {
  return categories.find((category) => bmi < category.upperBound);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const weight = Number(weightInput.value);
  const height = Number(heightInput.value);
  if (
    weightInput.value.trim() === "" ||
    heightInput.value.trim() === "" ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    showError("Enter a weight and height greater than zero to calculate your BMI.");
    return;
  }

  const bmi = weight / ((height / 100) ** 2);
  if (!Number.isFinite(bmi)) {
    showError("Those measurements are outside the range we can calculate. Please check and try again.");
    return;
  }

  const category = getCategory(bmi);
  errorMessage.hidden = true;
  bmiScore.replaceChildren(
    document.createTextNode(bmi.toFixed(1)),
    Object.assign(document.createElement("span"), { textContent: "BMI" }),
  );
  categoryBadge.className = `category-badge ${category.className}`;
  categoryBadge.textContent = category.name;
  healthTip.textContent = category.tip;
  resultCard.hidden = false;
});
