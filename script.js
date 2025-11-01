document.addEventListener('DOMContentLoaded', () => {
    const historyDisplay = document.querySelector('.history');
    const resultDisplay = document.querySelector('.result');
    const buttons = document.querySelector('.buttons');

    let currentInput = '0';
    let operator = null;
    let previousInput = null;
    let shouldResetDisplay = false;
    let memoryValue = 0;

    buttons.addEventListener('click', (e) => {
        if (e.target.matches('button')) {
            const button = e.target;
            const action = button.textContent;

            if (button.classList.contains('number')) {
                handleNumber(action);
            } else if (button.classList.contains('operator')) {
                handleOperator(action);
            } else if (button.classList.contains('function')) {
                handleFunction(action);
            } else if (button.classList.contains('memory')) {
                handleMemory(action);
            }
            updateDisplay();
        }
    });

    function handleNumber(number) {
        if (currentInput === '0' || shouldResetDisplay) {
            currentInput = number;
            shouldResetDisplay = false;
        } else {
            currentInput += number;
        }
    }

    function handleOperator(op) {
        if (op === '=') {
            calculate();
            return;
        }
        if (operator !== null && !shouldResetDisplay) {
            calculate();
        }
        previousInput = currentInput;
        operator = op;
        shouldResetDisplay = true;
        historyDisplay.textContent = `${previousInput} ${operator}`;
    }

    function handleFunction(func) {
        switch (func) {
            case 'C':
                currentInput = '0';
                operator = null;
                previousInput = null;
                historyDisplay.textContent = '';
                break;
            case 'CE':
                currentInput = '0';
                break;
            case '%':
                currentInput = (parseFloat(currentInput) / 100).toString();
                break;
            case '+/-':
                currentInput = (parseFloat(currentInput) * -1).toString();
                break;
            case '√':
                currentInput = Math.sqrt(parseFloat(currentInput)).toString();
                break;
        }
    }

    function handleMemory(mem) {
        switch (mem) {
            case 'MC':
                memoryValue = 0;
                break;
            case 'MR':
                currentInput = memoryValue.toString();
                break;
            case 'M+':
                memoryValue += parseFloat(currentInput);
                break;
            case 'M-':
                memoryValue -= parseFloat(currentInput);
                break;
        }
    }

    function calculate() {
        if (operator === null || previousInput === null) {
            return;
        }
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        let result;
        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = prev / current;
                break;
        }
        currentInput = result.toString();
        operator = null;
        previousInput = null;
        shouldResetDisplay = true;
        historyDisplay.textContent = '';

    }

    function updateDisplay() {
        resultDisplay.textContent = currentInput;
    }
});
