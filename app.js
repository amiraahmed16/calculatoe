let display = document.getElementById("display");

function addToDisplay(value) {
    display.value += value;
}
function clearDisplay() {
    display.value = "";
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
function deleteLast() {
    display.value = display.value.slice(0, -1);
}
function percentage() {
    display.value = display.value / 100;
}
function squareRoot() {
    display.value = Math.sqrt(display.value);
}
function square() {
    display.value = display.value * display.value;
}