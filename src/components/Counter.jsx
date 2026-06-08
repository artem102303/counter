import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => {
    setCount(count + step);
  };

  const decrement = () => {
    setCount((prev) => Math.max(0, prev - step));
  };

  return (
    <div className="counter">
      <h1>Counter</h1>

      <h2 style={{ color: count >= 50 ? 'red' : 'black' }}>
        {count}
      </h2>

      <div>
        <input
          type="number"
          value={step}
          min="1"
          onChange={(e) => setStep(Number(e.target.value))}
          placeholder="Step"
        />
      </div>

      <div>
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
}