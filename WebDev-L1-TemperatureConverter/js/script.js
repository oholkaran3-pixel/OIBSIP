"use strict";

const ABSOLUTE_ZERO_C = -273.15;
const ABSOLUTE_ZERO_F = -459.67;
const ABSOLUTE_ZERO_K = 0;

function roundTwo(value) {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  const clean = Object.is(rounded, -0) || rounded === 0 ? 0 : rounded;
  return clean.toFixed(2);
}

function validateTemperatureInput(rawValue, unit) {
  const trimmed = String(rawValue).trim();
  if (trimmed === "") {
    return { valid: false, error: "Please enter a temperature value." };
  }

  // Strict decimal pattern: optional +/-, digits with optional single decimal point
  const decimalPattern = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
  if (!decimalPattern.test(trimmed)) {
    return { valid: false, error: "Please enter a valid number." };
  }

  const numericValue = Number(trimmed);
  if (!Number.isFinite(numericValue)) {
    return { valid: false, error: "Please enter a valid finite number." };
  }

  if (unit === "C" && numericValue < ABSOLUTE_ZERO_C) {
    return {
      valid: false,
      error: "That is below absolute zero (-273.15 °C), the lowest possible temperature."
    };
  }
  if (unit === "F" && numericValue < ABSOLUTE_ZERO_F) {
    return {
      valid: false,
      error: "That is below absolute zero (-459.67 °F), the lowest possible temperature."
    };
  }
  if (unit === "K" && numericValue < ABSOLUTE_ZERO_K) {
    return {
      valid: false,
      error: "That is below absolute zero (0 K), the lowest possible temperature."
    };
  }

  return { valid: true, value: numericValue };
}

function convertTemperature(value, unit) {
  let celsius;
  if (unit === "C") {
    celsius = value;
  } else if (unit === "F") {
    celsius = ((value - 32) * 5) / 9;
  } else if (unit === "K") {
    celsius = value - 273.15;
  } else {
    throw new Error("Unsupported unit: " + unit);
  }

  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  return {
    C: roundTwo(celsius),
    F: roundTwo(fahrenheit),
    K: roundTwo(kelvin)
  };
}

if (typeof document !== "undefined") {
  const form = document.getElementById("converter-form");
  const tempInput = document.getElementById("temp-input");
  const unitSelect = document.getElementById("unit-select");
  const errorEl = document.getElementById("error-message");
  const resultC = document.getElementById("result-c");
  const resultF = document.getElementById("result-f");
  const resultK = document.getElementById("result-k");

  function clearResults() {
    resultC.textContent = "-- °C";
    resultF.textContent = "-- °F";
    resultK.textContent = "-- K";
  }

  function runConversion() {
    const check = validateTemperatureInput(tempInput.value, unitSelect.value);
    if (!check.valid) {
      errorEl.textContent = check.error;
      clearResults();
      return;
    }

    errorEl.textContent = "";
    const converted = convertTemperature(check.value, unitSelect.value);
    resultC.textContent = `${converted.C} °C`;
    resultF.textContent = `${converted.F} °F`;
    resultK.textContent = `${converted.K} K`;
  }

  tempInput.addEventListener("input", () => {
    if (tempInput.value.trim() === "") {
      errorEl.textContent = "";
      clearResults();
      return;
    }
    const check = validateTemperatureInput(tempInput.value, unitSelect.value);
    errorEl.textContent = check.valid ? "" : check.error;
  });

  unitSelect.addEventListener("change", () => {
    if (tempInput.value.trim() !== "") {
      runConversion();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runConversion();
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    roundTwo,
    validateTemperatureInput,
    convertTemperature
  };
}
