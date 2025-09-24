import React, { useState } from "react";
import "./Counter.css";

export const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count >= 30) {
      setCount(count + 5);
    } else {
      setCount(count + 1);
    }
  };

  const decrement = () => {
    if (count <= 0) return;
    if (count > 30) {
      setCount(count - 5);
    } else {
      setCount(count - 1);
    }
  };

  const isDecrementDisabled = count <= 0;

  return (
    <div className="counter-shell">
      <div className="counter-card">
        <h2 className="counter-title">Counter</h2>
        <div className="counter-display">{count}</div>
        <div className="counter-esep">
          <button className="btn" onClick={increment}>
            Increment
          </button>
          <button
            className="btn"
            onClick={decrement}
            disabled={isDecrementDisabled}
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
};
