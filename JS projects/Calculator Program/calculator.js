const display = document.getElementById("display");
const equalButton = document.getElementById("equal");

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && equalButton) {
        equalButton.click();
    }
});

function appendToDisplay(symbols) {
    display.value += symbols;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
