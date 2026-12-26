const topic = {
  id: 'tricky-bug-scenarios',
  title: 'Tricky Bugs & Output Prediction',
  section: 'interview-prep',
  sectionTitle: 'Interview Prep & Machine Coding',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Many React interviews include <strong>"What will this log?"</strong> or <strong>"Find the bug in this component"</strong> rounds. Below are the 5 most common traps and how to spot them immediately.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Trap 1 & 2: State Batching & Mutating State Directly',
      code: `// TRAP 1: Calling setCount(count + 1) three times
function Counter() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1); // schedules 0 + 1
    setCount(count + 1); // schedules 0 + 1
    setCount(count + 1); // schedules 0 + 1 -> Result is 1, NOT 3!
    // FIX: setCount((c) => c + 1) three times -> Result is 3!
  }
  return <button onClick={handleClick}>{count}</button>;
}

// TRAP 2: Mutating an array/object in place
function TodoBug() {
  const [items, setItems] = useState(['A']);
  function add() {
    items.push('B');
    setItems(items); // BUG: same array reference! Object.is(prev, next) is true -> NO re-render!
    // FIX: setItems((prev) => [...prev, 'B']);
  }
  return <button onClick={add}>{items.length}</button>;
}`,
      explanation: 'State is a snapshot for the current render. Using the updater function (c => c + 1) chains updates off the latest pending state. Always return a new object/array reference so Object.is detects the change.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Trap 3 & 4: Infinite Effect Loops & Component-Inside-Component',
      code: `// TRAP 3: Unstable object/array literal in useEffect dependencies
function UserLoader({ userId }) {
  const options = { id: userId }; // New object reference on EVERY render!
  useEffect(() => {
    fetchUser(options);
  }, [options]); // Infinite loop if fetchUser triggers a state update!
  // FIX: Depend on primitive [userId], or construct options inside useEffect.
}

// TRAP 4: Defining a component inside another component
function Parent() {
  const [text, setText] = useState('');
  // BUG: Child is recreated as a NEW function reference on every Parent render!
  // React unmounts & remounts Child on every keystroke, losing input focus!
  function ChildInput() {
    return <input value={text} onChange={(e) => setText(e.target.value)} />;
  }
  return <ChildInput />;
}`,
      explanation: 'React compares component function identity (ChildInput !== prevChildInput) during reconciliation. Always define components at module scope.',
    },
    {
      type: 'warning',
      body: 'Trap 5 — Async Stale Closure: In an event handler or timeout, console.log(count) after setCount(count + 1) logs the OLD count because state variables are const bindings for that render closure.',
    },
  ],
  quiz: [
    {
      id: 'bug-q1',
      difficulty: 'beginner',
      question: 'If count is 0 and a click handler calls setCount(count + 1) twice followed by console.log(count), what is logged and what is rendered?',
      options: [
        'Logs 2, renders 2',
        'Logs 0, renders 1',
        'Logs 1, renders 2',
        'Logs 0, renders 2',
      ],
      correctIndex: 1,
      explanation: 'count in the closure stays 0 during the handler (logs 0), and both non-functional calls compute 0 + 1 = 1 (renders 1).',
    },
    {
      id: 'bug-q2',
      difficulty: 'intermediate',
      question: 'Why does defining a child component inside a parent component cause inputs inside the child to lose focus on every keystroke?',
      options: [
        'Because JSX does not support nested functions',
        'A new component function reference is created on every render, causing React to unmount and remount the child subtree',
        'useState resets on every render',
        'React batches focus events',
      ],
      correctIndex: 1,
      explanation: 'New function identity === different component type during reconciliation, so React tears down the old DOM node (losing focus) and mounts a new one.',
    },
    {
      id: 'bug-q3',
      difficulty: 'intermediate',
      question: 'Why does calling items.push("x"); setItems(items); fail to update the UI?',
      options: [
        'Array.push is async',
        'React compares previous and next state with Object.is(); the mutated array has the exact same reference so React bails out',
        'useState only accepts primitives',
        'StrictMode blocks array mutations',
      ],
      correctIndex: 1,
      explanation: 'React skips re-rendering when Object.is(prevState, nextState) is true. Always create a new array/object.',
    },
    {
      id: 'bug-q4',
      difficulty: 'intermediate',
      question: 'What causes an infinite loop in useEffect(() => { setData({ ... }); }, [config]) when config is { page: 1 } defined in the render body?',
      options: [
        'setData is synchronous',
        'config is a new object reference on every render, so Object.is(prevConfig, nextConfig) is always false',
        'useEffect cannot depend on objects',
        'React Router re-triggers it',
      ],
      correctIndex: 1,
      explanation: 'Inline object/array literals get a new memory reference every render. Depend on primitive values (config.page) or memoize with useMemo.',
    },
  ],
};

export default topic;
