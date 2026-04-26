let runningTotal = 0;
let buffer = "0";
let previousOperator = null;

const screen = document.querySelector('.tela');

function buttonClicked(value) {
    if (isNaN(parseInt(value))) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = '0';
            runningTotal = 0;
            break;
        case ',':
            if (buffer.includes(',')) {
                return;
            }
            buffer += ',';
            break;
        case '%':
            if (buffer === '0' || buffer === '−') {
                return;
            }
            buffer = (parseFloat(buffer.replace(',', '.').replace('−', '-')) / 100).toString().replace('.', ',').replace('-', '−');
            break;
        case '=':
            if (previousOperator === null) {
                return
            }
            flushOperation(parseFloat(buffer.replace(',', '.').replace('−', '-')));
            previousOperator = null;
            buffer = runningTotal.toString().replace('-', '−').replace('.', ',');
            if (buffer.length > 14) {
                buffer = buffer.substring(0, 14);
            }
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = '0';
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
        case '−':
            if (buffer === '0') {
                buffer = '−';
            } else if (buffer === '−') {
                buffer = '0';
            } else {
                handleMath(symbol);
            }
            break;
    }
}
function handleMath(symbol) {
    if (buffer === '0' || buffer === '−') {
        return;
    }

    const intBuffer = parseFloat(buffer.replace(',', '.').replace('−', '-'));
    if (runningTotal === 0) {
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }
    previousOperator = symbol;
    buffer = '0';
}

function flushOperation(intBuffer) {
    if (previousOperator === '+') {
        runningTotal += intBuffer;
    } else if (previousOperator === '−') {
        runningTotal -= intBuffer;
    } else if (previousOperator === '×') {
        runningTotal *= intBuffer;
    } else if (previousOperator === '÷') {
        runningTotal /= intBuffer;
    }
}

function handleNumber(numberString) {
    if (buffer.length >= 14) {
        return;
    }
    if (buffer === '0') {
        buffer = numberString;
    } else {
        buffer += numberString;
    }
}

function init() {
    document.querySelector('.calc-botoes-container').addEventListener('click', function (event) {
        if (event.target.tagName === 'BUTTON') {
            buttonClicked(event.target.innerText);
        }
    })
}

init();
