import { useReducer } from 'react';

interface State {
  step: number;
  count: number;
}

type CounterAction =
  | { type: 'defined_step'; payload: State['step'] }
  | { type: 'increased_count' }
  | { type: 'decreased_count' }
  | { type: 'defined_count'; payload: State['count'] }
  | { type: 'resetted' };

const initialState: State = {
  step: 1,
  count: 0,
};

function stateReducer(state: State, action: CounterAction): State {
  switch (action.type) {
    case 'defined_step':
      return { ...state, step: action.payload };
    case 'increased_count':
      return { ...state, count: state.count + state.step };
    case 'decreased_count':
      return { ...state, count: state.count - state.step };
    case 'defined_count':
      return { ...state, count: action.payload };
    case 'resetted':
      return initialState;
    default:
      throw new Error('Unknown action');
  }
}

function DateCounter() {
  const [state, dispatch] = useReducer(stateReducer, initialState);

  const date = new Date('june 21 2027');
  date.setDate(date.getDate() + state.count);

  function defineStep(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch({ type: 'defined_step', payload: Number(e.target.value) });
  }

  function increase() {
    dispatch({ type: 'increased_count' });
  }

  function decrease() {
    dispatch({ type: 'decreased_count' });
  }

  function defineCount(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch({ type: 'defined_count', payload: Number(e.target.value) });
  }

  function reset() {
    dispatch({ type: 'resetted' });
  }

  return (
    <main className="counter">
      <div className="counter__step">
        <input
          className="counter__step-input"
          type="range"
          min="0"
          max="10"
          value={state.step}
          onChange={defineStep}
        />
        <span className="counter__step-text">{state.step}</span>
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
          value={state.count}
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
