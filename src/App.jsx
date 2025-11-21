import { useState } from "react";

const buttons = [
  ["C", "÷", "×", "⌫"],
  ["7", "8", "9", "−"],
  ["4", "5", "6", "+"],
  ["1", "2", "3", "="],
  ["0", ".", "", ""],
];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [prevValue, setPrevValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const isOperator = (value) => ["+", "−", "×", "÷"].includes(value);

  // Digit handler
  const handleDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay((current) => {
        if (current === "0") return digit; // replace leading zero
        return current + digit;
      });
    }
  };

  // Decimal point
  const handleDot = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }

    setDisplay((current) => {
      if (current.includes(".")) return current;
      return current + ".";
    });
  };

  // Clear all
  const handleClear = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  // Backspace (⌫)
  const handleBackspace = () => {
    setDisplay((current) => {
      if (current.length <= 1) return "0";
      return current.slice(0, -1);
    });
  };

  // Perform calculation
  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator && !waitingForOperand) {
      const currentValue = prevValue || 0;
      let result = currentValue;

      if (operator === "+") {
        result = currentValue + inputValue;
      } else if (operator === "−") {
        result = currentValue - inputValue;
      } else if (operator === "×") {
        result = currentValue * inputValue;
      } else if (operator === "÷") {
        result = inputValue === 0 ? 0 : currentValue / inputValue;
      }

      setPrevValue(result);
      setDisplay(String(result));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  // Equals
  const handleEquals = () => {
    if (operator == null || waitingForOperand) return;
    const inputValue = parseFloat(display);

    const currentValue = prevValue || 0;
    let result = currentValue;

    if (operator === "+") {
      result = currentValue + inputValue;
    } else if (operator === "−") {
      result = currentValue - inputValue;
    } else if (operator === "×") {
      result = currentValue * inputValue;
    } else if (operator === "÷") {
      result = inputValue === 0 ? 0 : currentValue / inputValue;
    }

    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleButtonClick = (value) => {
    if (value === "") return; // empty placeholders

    if (!isNaN(value)) {
      // digit
      handleDigit(value);
    } else if (value === ".") {
      handleDot();
    } else if (value === "C") {
      handleClear();
    } else if (value === "⌫") {
      handleBackspace();
    } else if (value === "=") {
      handleEquals();
    } else if (isOperator(value)) {
      performOperation(value);
    }
  };

  return (
    <div className="app-root">
      <div className="calculator">
        <div className="calc-header">
          <span className="calc-title">Calculator</span>
          <span className="calc-subtitle">React Demo</span>
        </div>

        <div className="calc-display">
          <div className="calc-display-text">{display}</div>
        </div>

        <div className="calc-buttons">
          {buttons.map((row, rowIndex) => (
            <div key={rowIndex} className="calc-row">
              {row.map((btn, i) => (
                <button
                  key={`${rowIndex}-${i}`}
                  className={`btn ${
                    btn === "C"
                      ? "btn-accent"
                      : btn === "="
                      ? "btn-primary"
                      : isOperator(btn)
                      ? "btn-operator"
                      : "btn-default"
                  } ${
                    btn === "0" && rowIndex === 4 && i === 0 ? "btn-zero" : ""
                  }`}
                  onClick={() => handleButtonClick(btn)}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
