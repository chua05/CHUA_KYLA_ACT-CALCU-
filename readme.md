# Simple Calculator Web App

This project is a **simple calculator** built using **HTML**, **CSS**, and **JavaScript**.  
It allows users to perform basic arithmetic operations with a clean modern UI and includes a **history feature** that keeps track of previous calculations.

---

## Project Overview

This calculator was created as part of my web development learning activity.  
The goal was to apply **DOM manipulation, CSS layout**, and **JavaScript logic** to build an interactive, functional calculator that looks neat and easy to use.

It supports:
- Basic operations: `+`, `−`, `×`, `÷`, and `%`
- Input formatting with commas (ex: `1,000,000`)
- Calculation history with a toggle view
- Auto text resizing when the number gets too long
- A dark-themed container with clean button styles

---

## Technologies Used

- **HTML5** – for structure and elements  
- **CSS3** – for styling and layout  
- **Vanilla JavaScript (ES6)** – for calculator logic and event handling  

---

## Features

✅ **Display Screen** – Shows the current input and result.  
✅ **History Panel** – Opens when the clock icon is clicked, showing past equations.  
✅ **Clear History Button** – Removes all stored history records.  
✅ **Responsive Layout** – Buttons and display adjust properly inside the calculator box.  
✅ **Max Digit Limit** – Prevents overflowing numbers for cleaner visuals.  
✅ **Formatted Numbers** – Automatically adds commas for better readability.  
✅ **Keyboard-Like Button Layout** – Buttons grouped by function, operator, and numbers.

---

## How It Works

- Each calculator button triggers a specific **JavaScript function**:
  - `appendCharacter()` adds digits or operators to the display.
  - `calculateResult()` processes the equation using `eval()` after replacing special symbols.
  - `backspace()` removes the last entered character.
  - `clearDisplay()` resets the screen to zero.
  - `toggleHistory()` shows or hides the history section.
  - `clearHistory()` deletes all previous calculations.

- When you calculate something, both the expression and the result will appear in the history panel. 
(You can try any operation to see how it looks.)
