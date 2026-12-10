const topic = {
  id: 'usecallback',
  title: 'useCallback',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'useCallback returns a memoized version of a callback function that only changes when one of its dependencies changes. It is primarily used to prevent unnecessary re-renders of child components that receive callbacks as props, especially when those children are wrapped in React.memo.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'The Problem useCallback Solves',
      code: `import { useState, useCallback, memo } from 'react';

// Without useCallback: SearchInput re-renders on every parent render
// because onSearch is a new function reference each time
const SearchInput = memo(function SearchInput({ onSearch }) {
  console.log('SearchInput rendered');
  return <input onChange={e => onSearch(e.target.value)} />;
});

function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  // BAD: new function every render, defeats React.memo
  // const handleSearch = (value) => {
  //   setQuery(value);
  // };

  // GOOD: same function reference between renders
  const handleSearch = useCallback((value) => {
    setQuery(value);
  }, []);

  return (
    <div>
      <SearchInput onSearch={handleSearch} />
      <p>Query: {query}</p>
      <p>Results: {results.length}</p>
    </div>
  );
}`,
      explanation: 'Every render creates new function instances. When you pass a function to a React.memo child, the new reference causes the child to re-render. useCallback returns the same function reference as long as dependencies are unchanged, allowing React.memo to skip the re-render.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useCallback with Dependencies',
      code: `import { useState, useCallback, memo } from 'react';

const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete }) {
  console.log(\`Rendering todo: \${todo.text}\`);
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Build an app', done: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleToggle = useCallback((id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }, []); // No deps needed: uses functional update

  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const handleAdd = useCallback(() => {
    if (!inputValue.trim()) return;
    setTodos(prev => [
      ...prev,
      { id: Date.now(), text: inputValue, done: false },
    ]);
    setInputValue('');
  }, [inputValue]); // Depends on inputValue

  return (
    <div>
      <input
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}`,
      explanation: 'handleToggle and handleDelete use functional updates (prev => ...) so they do not need any dependencies. handleAdd reads inputValue, so it must be listed as a dependency. When inputValue changes, handleAdd gets a new reference, but handleToggle and handleDelete remain stable.',
    },
    {
      type: 'tip',
      body: 'Use functional state updates (setTodos(prev => ...)) inside useCallback to avoid listing state as a dependency. This keeps the callback reference stable even when state changes.',
    },
    {
      type: 'text',
      body: 'useCallback(fn, deps) is equivalent to useMemo(() => fn, deps). The only difference is that useMemo caches the return value of the function, while useCallback caches the function itself.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useCallback as a useEffect Dependency',
      code: `import { useState, useCallback, useEffect } from 'react';

function DataFetcher({ userId, onDataLoaded }) {
  const [data, setData] = useState(null);

  // If onDataLoaded is not memoized by the parent, this effect
  // runs on every parent re-render
  useEffect(() => {
    let cancelled = false;

    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(result => {
        if (!cancelled) {
          setData(result);
          onDataLoaded(result);
        }
      });

    return () => { cancelled = true; };
  }, [userId, onDataLoaded]); // onDataLoaded must be stable

  return data ? <div>{data.name}</div> : <div>Loading...</div>;
}

function Parent() {
  const [user, setUser] = useState(null);

  // Memoize so DataFetcher's effect doesn't re-run unnecessarily
  const handleDataLoaded = useCallback((data) => {
    setUser(data);
  }, []);

  return <DataFetcher userId={1} onDataLoaded={handleDataLoaded} />;
}`,
      explanation: 'When a callback is listed in a useEffect dependency array, it must have a stable identity to prevent the effect from re-running on every render. useCallback ensures the function reference only changes when its dependencies change.',
    },
    {
      type: 'warning',
      body: 'Do not use useCallback everywhere. It adds complexity and memory overhead. Only use it when passing callbacks to memoized children (React.memo), when the callback is a dependency of useEffect or useMemo, or when profiling reveals unnecessary re-renders.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'When useCallback Does NOT Help',
      code: `function Form() {
  const [name, setName] = useState('');

  // UNNECESSARY: no memoized child receiving this callback
  // The overhead of useCallback is wasted here
  const handleChange = useCallback((e) => {
    setName(e.target.value);
  }, []);

  // Just use a regular function or inline arrow
  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Hello, {name}</p>
    </div>
  );
}

// Also unnecessary when the child is NOT memoized
function Parent() {
  const [count, setCount] = useState(0);

  // This useCallback is pointless: Child is not wrapped in React.memo
  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return <Child onClick={handleClick} />;
}

function Child({ onClick }) {
  // Re-renders whenever Parent re-renders regardless of useCallback
  return <button onClick={onClick}>Click</button>;
}`,
      explanation: 'If the receiving component is not memoized with React.memo, it will re-render when its parent renders regardless of prop stability. useCallback only prevents re-renders when combined with a memoized child.',
    },
  ],
  quiz: [
    {
      id: 'usecallback-q1',
      difficulty: 'basic',
      question: 'What does useCallback return?',
      options: [
        'The result of calling the function',
        'A memoized version of the callback function',
        'A ref to the function',
        'A promise that resolves to the function result',
      ],
      correctIndex: 1,
      explanation: 'useCallback returns the same function instance between renders as long as dependencies have not changed. It caches the function itself, not its return value.',
    },
    {
      id: 'usecallback-q2',
      difficulty: 'intermediate',
      question: 'useCallback is primarily useful when combined with:',
      options: [
        'useState, to prevent state updates',
        'React.memo, to prevent child components from re-rendering',
        'useRef, to store the callback in a ref',
        'useReducer, to memoize dispatch',
      ],
      correctIndex: 1,
      explanation: 'useCallback provides a stable function reference. React.memo performs a shallow prop comparison. Together, the stable reference from useCallback causes React.memo to skip re-rendering the child when the callback has not changed.',
    },
    {
      id: 'usecallback-q3',
      difficulty: 'intermediate',
      question: 'How can you avoid listing state as a dependency in useCallback?',
      options: [
        'Use the exhaustive-deps ESLint rule to auto-remove it',
        'Use a useRef to store the state',
        'Use functional state updates: setState(prev => prev + 1)',
        'List it as a dependency but set the array to empty',
      ],
      correctIndex: 2,
      explanation: 'Functional updates receive the latest state as an argument, so the callback does not need to close over the state variable. This keeps the dependency array smaller and the callback reference more stable.',
    },
    {
      id: 'usecallback-q4',
      difficulty: 'advanced',
      question: 'What is the relationship between useCallback and useMemo?',
      options: [
        'They are completely unrelated hooks with different purposes',
        'useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)',
        'useMemo is a more performant version of useCallback',
        'useCallback can only be used inside useMemo',
      ],
      correctIndex: 1,
      explanation: 'useCallback(fn, deps) is syntactic sugar for useMemo(() => fn, deps). Both cache a value based on dependencies. useCallback caches the function itself, while useMemo caches the return value of its factory function. In this equivalence, the factory returns the function, so useMemo caches the function.',
    },
  ],
};

export default topic;
