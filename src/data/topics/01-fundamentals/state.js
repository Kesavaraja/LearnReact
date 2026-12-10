const topic = {
  id: 'state',
  title: 'State',
  section: 'fundamentals',
  sectionTitle: 'React Fundamentals',
  difficulty: 'beginner',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'State is data that a component owns and manages internally. Unlike props (which come from a parent), state is local to the component and can be changed over time in response to user actions or other events. When state changes, React re-renders the component to reflect the new data. State is what makes React applications interactive.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useState — The Basic State Hook',
      code: `import { useState } from 'react';

function Counter() {
  // useState returns an array: [currentValue, setterFunction]
  // The argument (0) is the initial value
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Multiple state variables in one component
function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, agreed });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        type="email"
      />
      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        I agree to the terms
      </label>
      <button type="submit" disabled={!agreed}>
        Sign Up
      </button>
    </form>
  );
}`,
      explanation:
        'useState is a Hook that adds state to functional components. It takes an initial value and returns an array with two elements: the current state value and a function to update it. Each call to useState creates an independent piece of state.',
    },
    {
      type: 'warning',
      body: 'Never mutate state directly. Always use the setter function returned by useState. Writing count++ or myArray.push(item) will not trigger a re-render and will lead to bugs. You must create a new value and pass it to the setter.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'State Immutability — Updating Objects and Arrays',
      code: `import { useState } from 'react';

function ProfileEditor() {
  const [user, setUser] = useState({
    name: 'Alice',
    age: 28,
    address: { city: 'Portland', state: 'OR' },
  });

  // WRONG: Mutating state directly — will NOT cause a re-render
  // user.name = 'Bob';
  // setUser(user); // Same reference — React skips re-render!

  // CORRECT: Create a new object with the spread operator
  const updateName = (newName) => {
    setUser({ ...user, name: newName });
  };

  // CORRECT: Updating nested objects
  const updateCity = (newCity) => {
    setUser({
      ...user,
      address: { ...user.address, city: newCity },
    });
  };

  return (
    <div>
      <input
        value={user.name}
        onChange={(e) => updateName(e.target.value)}
      />
      <input
        value={user.address.city}
        onChange={(e) => updateCity(e.target.value)}
      />
      <p>
        {user.name}, {user.age}, {user.address.city}
      </p>
    </div>
  );
}

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Build a project', done: false },
  ]);

  // Adding an item (DO NOT use push)
  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, done: false }]);
  };

  // Removing an item (DO NOT use splice)
  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Updating an item in the array
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span
            onClick={() => toggleTodo(todo.id)}
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
          >
            {todo.text}
          </span>
          <button onClick={() => removeTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}`,
      explanation:
        'React relies on reference equality to detect state changes. If you mutate an object or array in place and pass the same reference to the setter, React sees no change and skips the re-render. Always create new objects/arrays using spread (...), map, filter, or concat.',
    },
    {
      type: 'text',
      body: 'State vs Props: Props are inputs passed from a parent — they are read-only to the child. State is internal data managed by the component itself — it can be changed via setter functions. A parent\'s state often becomes a child\'s props. When state updates, React re-renders the component and all its children.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Functional Updates (Updater Pattern)',
      code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  // PROBLEM: These three calls do NOT add up to +3
  const incrementThreeTimes = () => {
    setCount(count + 1); // schedules: set to 0 + 1 = 1
    setCount(count + 1); // schedules: set to 0 + 1 = 1 (count is still 0!)
    setCount(count + 1); // schedules: set to 0 + 1 = 1 (count is still 0!)
    // Result: count becomes 1, not 3
  };

  // SOLUTION: Use a functional updater
  const incrementThreeTimesCorrect = () => {
    setCount((prev) => prev + 1); // 0 -> 1
    setCount((prev) => prev + 1); // 1 -> 2
    setCount((prev) => prev + 1); // 2 -> 3
    // Result: count becomes 3
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementThreeTimesCorrect}>+3</button>
    </div>
  );
}`,
      explanation:
        'When you call the setter multiple times in the same event handler, React batches the updates. If you use the direct value (count + 1), each call reads the same stale value of count. The functional updater form (prev => prev + 1) receives the most recent pending state, so sequential updates build on each other correctly.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'State Batching',
      code: `import { useState } from 'react';

function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  console.log('Render!'); // Check how many times this logs

  const handleSubmit = () => {
    // React 18+: ALL state updates are batched, even in
    // setTimeout, promises, and native event handlers.
    // These three setter calls cause only ONE re-render.
    setName('');
    setEmail('');
    setStatus('submitted');
    // Only one "Render!" log after this function completes
  };

  const handleAsyncSubmit = async () => {
    const result = await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify({ name, email }),
    });

    // Even inside an async callback, React 18 batches these
    setName('');
    setEmail('');
    setStatus(result.ok ? 'success' : 'error');
    // Still only one re-render
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <p>Status: {status}</p>
      <button type="submit">Submit</button>
    </form>
  );
}`,
      explanation:
        'React 18 introduced automatic batching for all state updates, regardless of where they happen (event handlers, promises, setTimeout, etc.). Multiple setter calls within the same synchronous scope are batched into a single re-render for performance. In React 17 and earlier, only updates inside React event handlers were batched.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lifting State Up',
      code: `import { useState } from 'react';

// Two sibling components need to share temperature data.
// Solution: lift the state to their common parent.

function TemperatureInput({ scale, temperature, onTemperatureChange }) {
  const scaleNames = { c: 'Celsius', f: 'Fahrenheit' };

  return (
    <fieldset>
      <legend>Enter temperature in {scaleNames[scale]}:</legend>
      <input
        type="number"
        value={temperature}
        onChange={(e) => onTemperatureChange(e.target.value)}
      />
    </fieldset>
  );
}

function BoilingVerdict({ celsius }) {
  if (celsius >= 100) {
    return <p>The water would boil.</p>;
  }
  return <p>The water would not boil.</p>;
}

function toCelsius(f) {
  return ((f - 32) * 5) / 9;
}

function toFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function Calculator() {
  // State is lifted to the common parent
  const [temperature, setTemperature] = useState('');
  const [scale, setScale] = useState('c');

  const celsius =
    scale === 'f' ? toCelsius(parseFloat(temperature)) : parseFloat(temperature);
  const fahrenheit =
    scale === 'c' ? toFahrenheit(parseFloat(temperature)) : parseFloat(temperature);

  const handleCelsiusChange = (value) => {
    setScale('c');
    setTemperature(value);
  };

  const handleFahrenheitChange = (value) => {
    setScale('f');
    setTemperature(value);
  };

  return (
    <div>
      <TemperatureInput
        scale="c"
        temperature={scale === 'c' ? temperature : celsius.toFixed(1)}
        onTemperatureChange={handleCelsiusChange}
      />
      <TemperatureInput
        scale="f"
        temperature={scale === 'f' ? temperature : fahrenheit.toFixed(1)}
        onTemperatureChange={handleFahrenheitChange}
      />
      <BoilingVerdict celsius={celsius} />
    </div>
  );
}`,
      explanation:
        'When two sibling components need the same data, move the shared state to their closest common parent. The parent owns the state and passes it down as props along with setter callbacks. Both children stay in sync because they both derive their display values from the same single source of truth.',
    },
    {
      type: 'tip',
      body: 'Lazy initialization: If your initial state requires an expensive computation, pass a function to useState instead of the value directly. useState(() => computeExpensiveValue()) only runs the function on the first render, not on every re-render.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lazy State Initialization',
      code: `import { useState } from 'react';

function FilterableList({ items }) {
  // BAD: expensiveSort runs on EVERY render, even though
  // useState ignores the result after the first render
  // const [sorted, setSorted] = useState(expensiveSort(items));

  // GOOD: pass a function — it only runs once on mount
  const [sorted, setSorted] = useState(() => {
    console.log('Sorting... (only runs once)');
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  });

  return (
    <ul>
      {sorted.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`,
      explanation:
        'When you pass a value to useState, that expression is evaluated on every render (even though the result is discarded after the first render). Wrapping it in a function (lazy initializer) ensures the computation only happens once. Use this for reading from localStorage, parsing JSON, sorting large arrays, etc.',
    },
  ],
  quiz: [
    {
      id: 'state-q1',
      difficulty: 'basic',
      question: 'What is the correct way to update state in a functional component?',
      options: [
        'Directly modify the state variable: count = count + 1',
        'Use the setter function returned by useState: setCount(count + 1)',
        'Call this.setState({ count: count + 1 })',
        'Use document.getElementById to update the DOM directly',
      ],
      correctIndex: 1,
      explanation:
        'In functional components, you must use the setter function returned by useState to update state. Direct assignment does not trigger a re-render. this.setState is for class components only. Directly manipulating the DOM bypasses React entirely.',
    },
    {
      id: 'state-q2',
      difficulty: 'intermediate',
      question:
        'What is the output of count after clicking the button once?\n\nconst [count, setCount] = useState(0);\nconst handleClick = () => {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n};',
      options: ['0', '1', '2', '3'],
      correctIndex: 1,
      explanation:
        'All three setCount calls read the same stale value of count (0), so they all schedule "set to 1". React batches these and the final state is 1. To get 3, you must use the functional updater: setCount(prev => prev + 1).',
    },
    {
      id: 'state-q3',
      difficulty: 'intermediate',
      question: 'Why must state be treated as immutable in React?',
      options: [
        'JavaScript does not support mutable objects',
        'React uses reference equality to detect changes — mutating in place does not create a new reference, so React skips re-rendering',
        'Immutable state is required by the JavaScript specification',
        'Mutable state causes memory leaks in the browser',
      ],
      correctIndex: 1,
      explanation:
        'React compares the old and new state by reference (Object.is). If you mutate an existing object and pass the same reference to the setter, React sees no change and skips the re-render. Creating a new object/array gives React a new reference to compare, triggering the update.',
    },
    {
      id: 'state-q4',
      difficulty: 'advanced',
      question:
        'What is "lifting state up" and when should you use it?',
      options: [
        'Moving state into a global variable so all components can access it',
        'Moving state from a child to a common parent so multiple children can share and stay in sync with the same data',
        'Using useRef instead of useState for better performance',
        'Copying state from one component to another using props',
      ],
      correctIndex: 1,
      explanation:
        'Lifting state up means moving shared state to the closest common ancestor of the components that need it. The parent owns the state and passes it down as props with setter callbacks. This ensures a single source of truth and keeps sibling components in sync. It is one of the most fundamental data-flow patterns in React.',
    },
  ],
};

export default topic;
