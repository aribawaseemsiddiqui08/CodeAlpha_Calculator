let num1      = '';
let num2      = '';
let operator  = null;
let justCalc  = false;

const resultEl     = document.getElementById('result');
const expressionEl = document.getElementById('expression');

// ── Display update ──
function updateDisplay(val) {
  let display = String(val);
  if (display.length > 12) display = parseFloat(display).toExponential(5);
  resultEl.textContent = display;
  resultEl.classList.remove('pop');
  void resultEl.offsetWidth;
  resultEl.classList.add('pop');
  setTimeout(() => resultEl.classList.remove('pop'), 200);
}

function getExpression() {
  if (operator === null) return num1;
  return num1 + ' ' + operator + ' ' + num2;
}

// ── Number append ──
function appendNum(n) {
  if (justCalc) { num1 = ''; num2 = ''; operator = null; justCalc = false; }
  if (operator === null) {
    if (num1.length >= 12) return;
    num1 += n;
    updateDisplay(num1);
  } else {
    if (num2.length >= 12) return;
    num2 += n;
    updateDisplay(num2);
  }
  expressionEl.textContent = getExpression();
}

// ── Decimal point ──
function appendDot() {
  if (justCalc) { num1 = '0'; num2 = ''; operator = null; justCalc = false; }
  if (operator === null) {
    if (num1.includes('.')) return;
    if (num1 === '' || num1 === '-') num1 += '0';
    num1 += '.';
    updateDisplay(num1);
  } else {
    if (num2.includes('.')) return;
    if (num2 === '' || num2 === '-') num2 += '0';
    num2 += '.';
    updateDisplay(num2);
  }
  expressionEl.textContent = getExpression();
}

// ── Operator ──
function appendOp(op) {
  justCalc = false;
  if (num1 === '') return;
  if (num2 !== '') calculate(true);
  operator = op;
  num2     = '';
  expressionEl.textContent = getExpression();
}

// ── Calculate ──
function calculate(silent = false) {
  if (num1 === '' || operator === null || num2 === '') return;
  const a = parseFloat(num1);
  const b = parseFloat(num2);
  let res;

  if (operator === '+') res = a + b;
  if (operator === '−') res = a - b;
  if (operator === '×') res = a * b;
  if (operator === '÷') {
    if (b === 0) { updateDisplay('Error'); num1 = ''; num2 = ''; operator = null; return; }
    res = a / b;
  }

  res = Math.round(res * 1e10) / 1e10;

  if (!silent) {
    expressionEl.textContent = num1 + ' ' + operator + ' ' + num2 + ' =';
    updateDisplay(res);
    num1 = String(res); num2 = ''; operator = null; justCalc = true;
  } else {
    num1 = String(res); num2 = '';
  }
}

// ── Clear all ──
function clearAll() {
  num1 = ''; num2 = ''; operator = null; justCalc = false;
  updateDisplay('0');
  expressionEl.textContent = '';
}

// ── Backspace ──
function backspace() {
  justCalc = false;

  if (operator === null) {
    if (num1.length === 0) return;
    num1 = num1.slice(0, -1);
    updateDisplay(num1 || '0');
  } else if (num2 !== '') {
    num2 = num2.slice(0, -1);
    updateDisplay(num2 || '0');
  } else {
    operator = null;
    updateDisplay(num1 || '0');
  }
  expressionEl.textContent = getExpression();
}

// ── Toggle sign ──
function toggleSign() {
  if (operator === null) {
    if (num1 === '' || num1 === '0') return;
    num1 = num1.startsWith('-') ? num1.slice(1) : '-' + num1;
    updateDisplay(num1);
  } else {
    if (num2 === '' || num2 === '0') return;
    num2 = num2.startsWith('-') ? num2.slice(1) : '-' + num2;
    updateDisplay(num2);
  }
  expressionEl.textContent = getExpression();
}

// ── Percent ──
function percent() {
  if (operator === null) {
    if (num1 === '') return;
    num1 = String(Math.round((parseFloat(num1) / 100) * 1e10) / 1e10);
    updateDisplay(num1);
  } else {
    if (num2 === '') return;
    num2 = String(Math.round((parseFloat(num2) / 100) * 1e10) / 1e10);
    updateDisplay(num2);
  }
  expressionEl.textContent = getExpression();
}

// ── Keyboard support ──
document.addEventListener('keydown', function(e) {
  if (e.key >= '0' && e.key <= '9')             appendNum(e.key);
  else if (e.key === '.')                        appendDot();
  else if (e.key === '+')                        appendOp('+');
  else if (e.key === '-')                        appendOp('−');
  else if (e.key === '*')                        appendOp('×');
  else if (e.key === '/') { e.preventDefault();  appendOp('÷'); }
  else if (e.key === 'Enter' || e.key === '=')   calculate();
  else if (e.key === 'Backspace')                backspace();
  else if (e.key === 'Escape')                   clearAll();
  else if (e.key === '%')                        percent();
});