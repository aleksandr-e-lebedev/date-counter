import { useState } from 'react';

function DateCounter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const date = new Date('june 21 2027');
  date.setDate(date.getDate() + count);

  function defineStep(e: React.ChangeEvent<HTMLInputElement>) {
    setStep(Number(e.target.value));
  }

  function increase() {
    setCount(count + step);
  }

  function decrease() {
    setCount(count - step);
  }

  function defineCount(e: React.ChangeEvent<HTMLInputElement>) {
    setCount(Number(e.target.value));
  }

  function reset() {
    setStep(1);
    setCount(0);
  }

  return (
    <main className="counter">
      <div className="counter__step">
        <input
          className="counter__step-input"
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={defineStep}
        />
        <span className="counter__step-text">{step}</span>
      </div>

      <div className="counter__count">
        <button
          className="counter__decrease-button"
          type="button"
          onClick={decrease}
        >
          -
        </button>
        <input
          className="counter__count-input"
          value={count}
          onChange={defineCount}
        />
        <button
          className="counter__increase-button"
          type="button"
          onClick={increase}
        >
          +
        </button>
      </div>

      <p className="counter__date">{date.toDateString()}</p>

      <button className="counter__reset-button" type="button" onClick={reset}>
        Reset
      </button>
    </main>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1 className="app__title">Date Counter</h1>
      <DateCounter />
    </div>
  );
}
