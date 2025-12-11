import { useState } from "react";
import "./App.css";

export function Calculator() {
  const [display, setDisplay] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "C", "=", "+"
  ];

  const handleClick = (value) => {

    if (value === "C") {
      setDisplay("");
      return;
    }

    if (value === "=") {
      const regex = /^(\d+)([+\-*/])(\d+)$/;
      const match = display.match(regex);

      if (!match) {
        setDisplay("無効な式です");
        return;
      }

      const left = Number(match[1]);
      const op = match[2];
      const right = Number(match[3]);

      let result;

      switch (op) {
        case "+":
          result = left + right;
          break;
        case "-":
          result = left - right;
          break;
        case "*":
          result = left * right;
          break;
        case "/":
          if (right === 0) {
            setDisplay("無効な式です");
            return;
          }
          result = left / right;
          break;
      }

      setDisplay(String(result));
      return;
    }

    setDisplay((prev) => prev + value);
  };

  return (
    <div>
      <h2>電卓アプリ</h2>
      <div className="calculator-container"> {display === "" ? 0 : display}</div>
      <div className="button-grid">
        {buttons.map((btn) => (
          <button
            className="button"
            key={btn}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
