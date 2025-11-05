const displayText = document.getElementById("displayText");
const historyList = document.getElementById("history");
const historyPanel = document.getElementById("historyPanel");
const parenBtn = document.getElementById("parenBtn");
const MAX_DIGITS = 15;
let openParenthesis = true;

function toggleHistory() {
  historyPanel.style.display =
    historyPanel.style.display === "block" ? "none" : "block";
  if (historyPanel.style.display === "block") historyPanel.scrollTop = 0;
}

function clearHistory() {
  historyList.innerHTML = "";
}

function formatWithCommas(numStr) {
  if (numStr === "") return "";
  let [integer, decimal] = numStr.split(".");
  integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimal !== undefined ? `${integer}.${decimal}` : integer;
}

function unformat(numStr) {
  return numStr.replace(/,/g, "");
}

function appendCharacter(char) {
  let current = displayText.innerText;
  let raw = unformat(current);
  let digitsOnly = raw.replace(/[^0-9]/g, "");
  if (!isNaN(char) && digitsOnly.length >= MAX_DIGITS) return;

  if (raw === "0" && !isNaN(char)) {
    raw = char;
  } else {
    const lastChar = raw.slice(-1);
    if (isNaN(char) && isNaN(lastChar) && char !== ".") return;
    if (char === ".") {
      const block = raw.split(/[-+*/]/).pop();
      if (block.includes(".")) return;
      if (block === "") raw += "0";
    }
    raw += char;
  }

  let formatted = raw
    .split(/([+\-*/])/)
    .map(part => {
      if (part === "" || isNaN(part)) return part;
      if (part.includes(".")) {
        let [int, dec] = part.split(".");
        int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return dec !== undefined ? `${int}.${dec}` : int;
      }
      return formatWithCommas(part);
    })
    .join("");

  displayText.innerText = formatted;
  autoShrink();
}

function autoShrink() {
  let digits = unformat(displayText.innerText).replace(/[^0-9]/g, "").length;
  digits > 9
    ? displayText.classList.add("shrink")
    : displayText.classList.remove("shrink");
}

function clearDisplay() {
  displayText.innerText = "0";
  displayText.classList.remove("shrink");
}

function backspace() {
  let raw = unformat(displayText.innerText);
  if (raw.length <= 1) {
    displayText.innerText = "0";
  } else {
    raw = raw.slice(0, -1);
    let formatted = raw
      .split(/([+\-*/])/)
      .map(part => (!isNaN(part) && part !== "" ? formatWithCommas(part) : part))
      .join("");
    displayText.innerText = formatted;
  }
  autoShrink();
}

function calculateResult() {
  try {
    let expr = unformat(displayText.innerText)
      .replace(/×/g, "*")
      .replace(/÷/g, "/");
    expr = handlePercent(expr);
    const result = eval(expr);
    addToHistory(displayText.innerText, result);
    displayText.innerText = formatWithCommas(result.toString());
    autoShrink();
  } catch (e) {
    console.error(e);
    displayText.innerText = "Error";
  }
}

function handlePercent(expr) {
  const parts = expr.split(/([+\-*/])/);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].includes("%")) {
      const num = parseFloat(parts[i].replace("%", ""));
      if (i > 0 && ["+", "-", "*", "/"].includes(parts[i - 1])) {
        const prev = parseFloat(parts[i - 2]);
        const operator = parts[i - 1];
        if (operator === "+" || operator === "-") {
          parts[i] = `(${prev}*${num}/100)`;
        } else if (operator === "*" || operator === "/") {
          parts[i] = `(${num}/100)`;
        }
      } else {
        parts[i] = `(${num}/100)`;
      }
    }
  }
  return parts.join("");
}

function addToHistory(expression, result) {
  const item = document.createElement("li");
  item.innerHTML = `<span>${expression}</span> <span>= ${formatWithCommas(result.toString())}</span>`;
  historyList.prepend(item);
  if (historyList.childElementCount > 6) {
    historyList.removeChild(historyList.lastChild);
  }
}

function toggleParenthesis() {
  appendCharacter(openParenthesis ? "(" : ")");
  parenBtn.classList.toggle("active", openParenthesis);
  openParenthesis = !openParenthesis;
}
