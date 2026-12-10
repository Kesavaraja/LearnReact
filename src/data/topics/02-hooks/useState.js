const topic = {
  id: 'usestate',
  title: 'useState',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'useState is the most fundamental React hook. It lets you add reactive state to function components. When state changes, React re-renders the component to reflect the new data. Understanding useState deeply is essential because every other hook builds on concepts introduced here.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Usage',
      code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
      explanation: 'useState returns a pair: the current state value and a setter function. The argument passed to useState (0 here) is the initial state, used only on the first render.',
    },
    {
      type: 'text',
      body: 'The setter function from useState can accept either a new value directly or an updater function. When your next state depends on the previous state, always use the functional updater form to avoid stale state bugs.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Functional Updates',
      code: `function Counter() {
  const [count, setCount] = useState(0);

  // Dangerous: uses stale closure value if batched
  const incrementWrong = () => {
    setCount(count + 1);
    setCount(count + 1); // Still uses the same 'count' value!
  };

  // Correct: uses the latest state via updater function
  const incrementRight = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1); // Correctly increments twice
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementWrong}>+2 (broken)</button>
      <button onClick={incrementRight}>+2 (correct)</button>
    </div>
  );
}`,
      explanation: 'When you call setCount(count + 1) twice in the same event handler, both calls see the same count value from that render. The updater function (prev => prev + 1) always receives the most recent state, so chaining works correctly.',
    },
    {
      type: 'tip',
      body: 'Always use functional updates (prev => newValue) when the new state depends on the previous state. This avoids subtle bugs with stale closures and batched updates.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lazy Initialization',
      code: `function ExpensiveComponent() {
  // BAD: computeInitialState runs on every render
  // const [data, setData] = useState(computeExpensiveValue());

  // GOOD: pass a function — React calls it only on mount
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('formData');
    return saved ? JSON.parse(saved) : { name: '', email: '' };
  });

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}`,
      explanation: 'When the initial state requires an expensive computation (parsing JSON, reading localStorage, heavy calculations), pass a function to useState. React will only call this initializer function during the first render, not on subsequent re-renders.',
    },
    {
      type: 'warning',
      body: 'Do not call the expensive function directly as useState(expensiveFn()). The parentheses mean it runs on every render even though the result is discarded after the first. Use useState(() => expensiveFn()) instead.',
    },
    {
      type: 'text',
      body: 'When working with objects and arrays in state, you must always create new references. React uses Object.is() to compare old and new state, so mutating an existing object or array will not trigger a re-render.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Objects and Arrays in State',
      code: `function UserProfile() {
  const [user, setUser] = useState({
    name: 'Alice',
    age: 30,
    hobbies: ['reading', 'coding'],
  });

  const updateName = (newName) => {
    // Spread to create a new object
    setUser(prev => ({ ...prev, name: newName }));
  };

  const addHobby = (hobby) => {
    setUser(prev => ({
      ...prev,
      hobbies: [...prev.hobbies, hobby],
    }));
  };

  const removeHobby = (index) => {
    setUser(prev => ({
      ...prev,
      hobbies: prev.hobbies.filter((_, i) => i !== index),
    }));
  };

  // BAD: direct mutation — will NOT trigger re-render
  // user.name = 'Bob';
  // user.hobbies.push('gaming');

  return (
    <div>
      <h2>{user.name}, age {user.age}</h2>
      <ul>
        {user.hobbies.map((hobby, i) => (
          <li key={i}>
            {hobby}
            <button onClick={() => removeHobby(i)}>Remove</button>
          </li>
        ))}
      </ul>
      <button onClick={() => addHobby('gaming')}>Add Gaming</button>
    </div>
  );
}`,
      explanation: 'Always spread objects and arrays to create new references when updating state. Direct mutation (user.name = "Bob") will not cause a re-render because the object reference stays the same.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Nested Object Updates',
      code: `function SettingsForm() {
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: {
      email: true,
      push: false,
      sms: false,
    },
  });

  const toggleNotification = (type) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: !prev.notifications[type],
      },
    }));
  };

  return (
    <div>
      <h3>Notification Settings</h3>
      {Object.entries(settings.notifications).map(([key, value]) => (
        <label key={key}>
          <input
            type="checkbox"
            checked={value}
            onChange={() => toggleNotification(key)}
          />
          {key}
        </label>
      ))}
    </div>
  );
}`,
      explanation: 'Deeply nested updates require spreading at every level. For very deep structures, consider useReducer or a state management library like Immer to simplify immutable updates.',
    },
    {
      type: 'text',
      body: 'React 18 introduced automatic batching for all updates, not just event handlers. In React 17, only synthetic event handlers were batched. Now, updates inside setTimeout, promises, and native event handlers are also batched into a single re-render.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Automatic Batching in React 18',
      code: `function BatchingDemo() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  const handleClick = () => {
    // React 18: these are batched into ONE re-render
    setCount(c => c + 1);
    setFlag(f => !f);
    // Component only renders once after both updates
  };

  const handleAsync = () => {
    fetch('/api/data').then(() => {
      // React 18: ALSO batched (was NOT in React 17)
      setCount(c => c + 1);
      setFlag(f => !f);
    });
  };

  // To opt out of batching (rare), use flushSync
  // import { flushSync } from 'react-dom';
  // flushSync(() => setCount(c => c + 1));
  // flushSync(() => setFlag(f => !f));

  console.log('Rendered!'); // Logs once per click, not twice

  return (
    <div>
      <p>Count: {count}, Flag: {String(flag)}</p>
      <button onClick={handleClick}>Update Both</button>
      <button onClick={handleAsync}>Async Update</button>
    </div>
  );
}`,
      explanation: 'Automatic batching groups multiple state updates into a single re-render for better performance. This happens by default in React 18 for all contexts including async code.',
    },
    {
      type: 'tip',
      body: 'If you have many related pieces of state that update together, consider using useReducer instead. It keeps related logic in one place and makes complex state transitions easier to reason about.',
    },
  ],
  quiz: [
    {
      id: 'usestate-q1',
      difficulty: 'basic',
      question: 'What does useState return?',
      options: [
        'An array with the current state value and a setter function',
        'An object with state and setState properties',
        'Just the current state value',
        'A function that returns the state',
      ],
      correctIndex: 0,
      explanation: 'useState returns a two-element array: [currentState, setterFunction]. We typically destructure it using array destructuring like const [count, setCount] = useState(0).',
    },
    {
      id: 'usestate-q2',
      difficulty: 'intermediate',
      question: 'What is the output after clicking the button once?\n\nconst [count, setCount] = useState(0);\nconst handleClick = () => {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n};',
      options: [
        'count is 3',
        'count is 1',
        'count is 2',
        'count is 0',
      ],
      correctIndex: 1,
      explanation: 'All three setCount calls use the same stale count value (0) from the current render closure. Each call sets count to 0 + 1 = 1. The last one wins, so count becomes 1. Use the functional form setCount(prev => prev + 1) to increment three times.',
    },
    {
      id: 'usestate-q3',
      difficulty: 'intermediate',
      question: 'Why should you pass a function to useState for expensive initial values?',
      options: [
        'It makes the code more readable',
        'The function is only executed once on mount, not on every re-render',
        'It prevents the state from being reset',
        'React requires functions for non-primitive initial values',
      ],
      correctIndex: 1,
      explanation: 'When you pass useState(() => expensiveComputation()), React only calls that function during the initial render. If you wrote useState(expensiveComputation()), the computation runs on every render even though its result is thrown away after the first.',
    },
    {
      id: 'usestate-q4',
      difficulty: 'advanced',
      question: 'Which update correctly adds an item to a nested array inside state?\n\nconst [data, setData] = useState({ users: [{ name: "Alice", tags: ["admin"] }] });',
      options: [
        'data.users[0].tags.push("editor"); setData(data);',
        'setData(prev => ({ ...prev, users: prev.users.map((u, i) => i === 0 ? { ...u, tags: [...u.tags, "editor"] } : u) }));',
        'setData({ users: [{ ...data.users[0], tags: data.users[0].tags.concat("editor") }] });',
        'Both B and C are correct approaches',
      ],
      correctIndex: 3,
      explanation: 'Both B and C create new object references at every level of nesting. Option A mutates the existing array and object in place and passes the same reference, so React will not detect the change. B uses the updater function which is safest; C also works but does not use the updater pattern.',
    },
  ],
};

export default topic;
