// Select the screen
const screen = document.querySelector('.screen');

// Select all calculator buttons
const buttons = document.querySelectorAll('.calc-button');

let currentInput = "0";   
let operator = null;    
let firstValue = null;   
let waitingForSecond = false; 

function updateScreen() {
    screen.textContent = currentInput;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent.trim();

        // Clear
        if (value === "c") {
            currentInput = "0";
            firstValue = null;
            operator = null;
            waitingForSecond = false;
            updateScreen();
            return;
        }

        // Backspace
        if (value === "←" || value === "←") {
            currentInput = currentInput.slice(0, -1) || "0";
            updateScreen();
            return;
        }

        // Operators (+, -, ×, ÷)
        if (["+", "−", "×", "÷"].includes(value)) {
            if (firstValue === null) {
                firstValue = parseFloat(currentInput);
            } else if (!waitingForSecond) {
                firstValue = calculate(firstValue, parseFloat(currentInput), operator);
                updateScreen();
            }
            operator = value;
            waitingForSecond = true;
            return;
        }

        // Equals (=)
        if (value === "=") {
            if (operator && !waitingForSecond) {
                firstValue = calculate(firstValue, parseFloat(currentInput), operator);
                currentInput = String(firstValue);
                operator = null;
                updateScreen();
            }
            return;
        }

        // Numbers
        if (waitingForSecond) {
            currentInput = value;
            waitingForSecond = false;
        } else {
            currentInput = currentInput === "0" ? value : currentInput + value;
        }
        updateScreen();
    });
});

// Calculation function
function calculate(a, b, operator) {
    switch (operator) {
        case "+": return a + b;
        case "−": return a - b;
        case "×": return a * b;
        case "÷": return b !== 0 ? a / b : "Error";
        default: return b;
    }
}

// Initialize screen
updateScreen();
