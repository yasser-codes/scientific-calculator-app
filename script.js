const display = document.getElementById("display");
const container = document.getElementById("container");

function insertAtCursor(text) {
  const start = display.selectionStart;
  const end = display.selectionEnd;
  const before = display.value.substring(0, start);
  const after = display.value.substring(end);

  display.value = before + text + after;
  const newPos = start + text.length;
  display.selectionStart = display.selectionEnd = newPos;
  display.focus();
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  const start = display.selectionStart;
  const end = display.selectionEnd;

  if (start === end && start > 0) {
    display.value = display.value.substring(0, start - 1) + display.value.substring(end);
    display.selectionStart = display.selectionEnd = start - 1;
  } else if (start !== end) {
    display.value = display.value.substring(0, start) + display.value.substring(end);
    display.selectionStart = display.selectionEnd = start;
  }
  display.focus();
}

// nth root function
function nthRoot(x, n) {
  return Math.pow(x, 1 / n);
}

// Factorial function
function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function calculate() {
  try {
    let expr = display.value
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/%/g, '/100');
    
    const result = Function('"use strict"; return (' + expr + ')')();
    
    if (Number.isInteger(result)) {
      display.value = result;
    } else {
      display.value = parseFloat(result.toFixed(10));
    }
  } catch (error) {
    display.value = "Error";
    setTimeout(() => {
      display.value = "";
    }, 1500);
  }
}

function toggleMode() {
  const mode = document.getElementById("mode").value;
  const sciButtons = document.getElementById("scientific-buttons");
  
  if (mode === "scientific") {
    sciButtons.classList.remove("hidden");
  } else {
    sciButtons.classList.add("hidden");
  }
}
document.addEventListener("keydown", function (event) {
  const key = event.key;
  
  if (!isNaN(key) || "+-*/().%".includes(key)) {
    insertAtCursor(key);
    event.preventDefault();
  }
  
  if (key === "Enter") {
    event.preventDefault();
    calculate();
  }
  
  if (key === "Backspace") {
    event.preventDefault();
    backspace();
  }
  
  if (key.toLowerCase() === "c") {
    clearDisplay();
    event.preventDefault();
  }
  
  if (key === "Escape") {
    clearDisplay();
  }
  if (event.shiftKey) {
    switch(key) {
      case 'S': insertAtCursor('Math.sin('); break;
      case 'C': insertAtCursor('Math.cos('); break;
      case 'T': insertAtCursor('Math.tan('); break;
      case 'L': insertAtCursor('Math.log10('); break;
      case 'Q': insertAtCursor('Math.sqrt('); break;
      case 'P': insertAtCursor('Math.PI'); break;
      case 'E': insertAtCursor('Math.E'); break;
    }
    event.preventDefault();
  }
});

toggleMode();