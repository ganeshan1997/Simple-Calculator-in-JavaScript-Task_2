// Get input values function
function getValues() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  return { num1, num2 };
}

// Addition
function add() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = num1 + num2;
}

// Subtraction
function subtract() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = num1 - num2;
}

// Multiplication
function multiply() {
  let { num1, num2 } = getValues();
  document.getElementById("result").innerText = num1 * num2;
}

// Division
function divide() {
  let { num1, num2 } = getValues();
  if (num2 === 0) {
    document.getElementById("result").innerText = "Error (Divide by 0)";
  } else {
    document.getElementById("result").innerText = num1 / num2;
  }
}

// Square
function square() {
  let num1 = parseFloat(document.getElementById("num1").value);
  document.getElementById("result").innerText = num1 * num1;
}

// Cube
function cube() {
  let num1 = parseFloat(document.getElementById("num1").value);
  document.getElementById("result").innerText = num1 * num1 * num1;
}