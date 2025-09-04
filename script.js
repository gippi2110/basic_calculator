// Get references to the display element and all calculator keys
const display = document.getElementById('display');
const keys = document.querySelectorAll('.key');

// Initialize variables to manage calculator state
let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

// Function to update the display
function updateDisplay() {
    display.innerText = displayValue;
}

// Initial display update
updateDisplay();

// Add a single event listener to the parent container for all keys
document.querySelector('.calculator-keys').addEventListener('click', (event) => {
    // Ensure the click was on a button
    if (!event.target.matches('button')) {
        return;
    }

    const key = event.target;
    const keyValue = key.innerText;

    // Categorize the key based on its content or class
    if (!isNaN(parseInt(keyValue))) { // It's a number
        inputDigit(keyValue);
    } else if (keyValue === '.') {
        inputDecimal(keyValue);
    } else if (keyValue === 'AC') {
        resetCalculator();
    } else if (keyValue === '=') {
        handleOperator('=');
    } else if (keyValue === 'x²') {
        handleSquare();
    } else { // It's an operator (+, -, *, /, %)
        handleOperator(keyValue);
    }

    // Update the display after every key press
    updateDisplay();
});

// Function to handle number inputs
function inputDigit(digit) {
    if (waitingForSecondOperand) {
        displayValue = digit;
        waitingForSecondOperand = false;
    } else {
        // Overwrite '0' or concatenate the digit
        displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

// Function to handle decimal point input
function inputDecimal(dot) {
    // If we are waiting for a new number, start with '0.'
    if (waitingForSecondOperand) {
        displayValue = '0.';
        waitingForSecondOperand = false;
        return;
    }
    // Add decimal only if it doesn't already exist
    if (!displayValue.includes(dot)) {
        displayValue += dot;
    }
}

// Function to handle operator inputs
function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    // If there is an operator and we are not waiting for a new number, perform the calculation
    if (operator && !waitingForSecondOperand) {
        const result = calculate(firstOperand, inputValue, operator);
        displayValue = `${parseFloat(result.toFixed(7))}`; // Round to 7 decimal places
        firstOperand = result;
    } else {
        // If it's the first number, store it
        firstOperand = inputValue;
    }

    // Set flags for the next operation
    waitingForSecondOperand = true;
    operator = nextOperator === '=' ? null : nextOperator;
}

// Function to calculate the square of a number
function handleSquare() {
    const inputValue = parseFloat(displayValue);
    const result = inputValue * inputValue;
    displayValue = `${parseFloat(result.toFixed(7))}`;
    firstOperand = result; // Allows chaining operations after squaring
    waitingForSecondOperand = true;
}


// The core calculation logic
function calculate(first, second, op) {
    if (op === '+') return first + second;
    if (op === '-') return first - second;
    if (op === '*') return first * second;
    if (op === '/') {
        // Handle division by zero
        return second === 0 ? 'Error' : first / second;
    }
    if (op === '%') return first % second;
    return second; // Return second operand if no operator
}

// Function to reset the calculator to its initial state
function resetCalculator() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
}