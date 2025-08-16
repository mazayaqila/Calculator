const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
  display.value = eval(display.value);
}

function clearDisplay() {
  display.value = "";
}
