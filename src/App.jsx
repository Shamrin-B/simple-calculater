
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState("");

  const calculate = () => {
    try {
      const expression = display.replace(/%/g, "/100");

      if (!/^[0-9+\-*/.()\s]+$/.test(expression)) {
        setDisplay("Error");
        return;
      }

      const result = Function('"use strict"; return (' + expression + ")")();

      if (!Number.isFinite(result)) {
        setDisplay("Error");
        return;
      }

      setHistory(display + " =");
      setDisplay(String(Number(result.toFixed(10))));
    } catch {
      setDisplay("Error");
    }
  };

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
      setHistory("");
      return;
    }

    if (value === "DEL") {
      setDisplay((prev) =>
        prev.length > 1 ? prev.slice(0, -1) : "0"
      );
      return;
    }

    if (value === "=") {
      calculate();
      return;
    }

    if (display === "Error") {
      setDisplay("0");
    }

    setDisplay((prev) => {
      let current = prev === "Error" ? "0" : prev;

      if ("+-*/".includes(value)) {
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
    { value: "AC", type: "special" },
    { value: "DEL", type: "special" },
    { value: "%", type: "operator" },
    { value: "/", type: "operator" },

    { value: "7", type: "number" },
    { value: "8", type: "number" },
    { value: "9", type: "number" },
    { value: "*", type: "operator" },

    { value: "4", type: "number" },
    { value: "5", type: "number" },
    { value: "6", type: "number" },
    { value: "-", type: "operator" },

    { value: "1", type: "number" },
    { value: "2", type: "number" },
    { value: "3", type: "number" },
    { value: "+", type: "operator" },

    { value: "0", type: "number zero" },
    { value: ".", type: "number" },
    { value: "=", type: "equal" },
  ];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (/^[0-9.+\-*/%]$/.test(event.key)) {
        handleClick(event.key);
      } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
      } else if (event.key === "Backspace") {
        handleClick("DEL");
      } else if (event.key === "Escape") {
        handleClick("AC");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [display]);

  return (
    <div className="main-container">

      <header className="top-header">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span>CALCULATOR</span>
        </div>
        <div className="header-tag">SMART & SIMPLE</div>
      </header>

      <main className="calculator-section">

        <div className="welcome-section">
          <span className="welcome-tag">WELCOME</span>
          <h1>Simple Calculator</h1>
          <p>Calculate anything, anytime.</p>
        </div>

        <div className="calculator-card">

          <div className="calculator-heading">
            <span>STANDARD</span>
            <span className="online-dot">● READY</span>
          </div>

          <div className="screen">
            <div className="history">{history}</div>
            <div className="display">{display}</div>
          </div>

          <div className="button-grid">
            {buttons.map((button) => (
              <button
                key={button.value}
                className={`calc-button ${button.type}`}
                onClick={() => handleClick(button.value)}
              >
                {button.value === "*" ? "×" :
                 button.value === "/" ? "÷" :
                 button.value}
              </button>
            ))}
          </div>

          <div className="keyboard-hint">
            Use your keyboard for quick calculations
          </div>

        </div>

        <div className="developer">
          <span>DESIGNED & DEVELOPED BY</span>
          <h2>Shamrin B</h2>
          <p>Made with ❤️ using React.js</p>
        </div>

      </main>

      <footer className="bottom-footer">
        © 2026 Shamrin B. All Rights Reserved.
      </footer>

    </div>
  );
}

export default App;
