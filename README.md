# calculater
# Ex04 Simple Calculator - React Project
## Date:14-03-2026
## Name : 
## Reg No :

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
App.jsx
```

import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setDisplay("0");
      setExpression("");
      return;
    }

    if (value === "DEL") {
      setDisplay((prev) =>
        prev.length > 1 ? prev.slice(0, -1) : "0"
      );
      return;
    }

    if (value === "=") {
      try {
        const result = Function(
          '"use strict"; return (' + display + ")"
        )();

        if (!Number.isFinite(result)) {
          setDisplay("Error");
        } else {
          setDisplay(String(Number(result.toFixed(10))));
        }
      } catch {
        setDisplay("Error");
      }
      return;
    }

    if (display === "Error") {
      setDisplay("0");
    }

    setDisplay((prev) => {
      const current = prev === "Error" ? "0" : prev;

      if ("+-*/".includes(value)) {
        if (current === "0" && value !== "-") {
          return current;
        }

        if ("+-*/".includes(current.slice(-1))) {
          return current.slice(0, -1) + value;
        }
      }

      if (value === ".") {
        const lastNumber = current.split(/[+\-*/]/).pop();
        if (lastNumber.includes(".")) return current;
      }

      if (current === "0" && value !== ".") {
        return value;
      }

      return current + value;
    });
  };

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", "."
  ];

  return (
    <div className="app">
      <div className="calculator">
        <h1>Simple Calculator</h1>

        <div className="display">
          {display}
        </div>

        <div className="buttons">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => handleClick(btn)}
              className={`
                ${["+", "-", "*", "/"].includes(btn) ? "operator" : ""}
                ${btn === "=" ? "equal" : ""}
                ${btn === "C" || btn === "DEL" ? "clear" : ""}
                ${btn === "0" ? "zero" : ""}
              `}
            >
              {btn === "*" ? "×" : btn === "/" ? "÷" : btn}
            </button>
          ))}
        </div>

        <p className="footer">Built with React.js ❤️</p>
      </div>
    </div>
  );
}

export default App;
```
App.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
}

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #d8b4fe, #a5b4fc);
  padding: 20px;
}

.calculator {
  width: 100%;
  max-width: 360px;
  padding: 25px;
  background: #ffffff;
  border-radius: 25px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.calculator h1 {
  text-align: center;
  color: #6b21a8;
  font-size: 24px;
  margin-bottom: 20px;
}

.display {
  width: 100%;
  min-height: 80px;
  padding: 20px 15px;
  margin-bottom: 20px;
  background: #f3e8ff;
  border-radius: 12px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  font-size: clamp(24px, 7vw, 32px);
  font-weight: bold;
  color: #581c87;
  overflow-x: auto;
  white-space: nowrap;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.buttons button {
  height: 65px;
  border: none;
  border-radius: 14px;
  background: #f3f0f7;
  color: #333;
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.buttons button:hover {
  background: #e9d5ff;
  transform: scale(1.04);
}

.buttons button:active {
  transform: scale(0.95);
}

.buttons .operator {
  background: #c084fc;
  color: white;
}

.buttons .operator:hover {
  background: #a855f7;
}

.buttons .clear {
  background: #fda4af;
  color: #881337;
}

.buttons .clear:hover {
  background: #fb7185;
}

.buttons .equal {
  background: #7c3aed;
  color: white;
  grid-row: span 2;
  height: 142px;
}

.buttons .equal:hover {
  background: #6d28d9;
}

.buttons .zero {
  grid-column: span 2;
}

.footer {
  text-align: center;
  color: #888;
  font-size: 13px;
  margin-top: 20px;
}

@media (max-width: 400px) {
  .calculator {
    padding: 18px;
  }

  .buttons {
    gap: 8px;
  }

  .buttons button {
    height: 58px;
    font-size: 19px;
  }

  .buttons .equal {
    height: 124px;
  }
}
```


## OUTPUT
![alt text](<Screenshot 2026-11-30 154137-1.png>)

![alt text](<Screenshot 2026-11-30 154410.png>)
## RESULT
The program for developing a simple calculator in React.js is executed successfully.
