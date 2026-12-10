const topic = {
  id: 'usememo-usecallback',
  title: 'useMemo and useCallback',
  section: 'performance',
  sectionTitle: 'Performance Optimization',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'useMemo and useCallback are React hooks for memoization. useMemo caches the result of an expensive computation so it is not recalculated on every render. useCallback caches a function definition so the same reference is reused across renders. Both accept a dependency array and only recompute when a dependency changes. They are primarily useful for preserving referential equality and avoiding expensive recalculations.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useMemo: Caching Expensive Computations',
      code: `import { useState, useMemo } from 'react';

function ProductList({ products, searchTerm }) {
  // Without useMemo: this filtering and sorting runs on every render,
  // even if products and searchTerm haven't changed
  const filteredProducts = useMemo(() => {
    console.log('Filtering products...');
    return products
      .filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => a.price - b.price);
  }, [products, searchTerm]);

  // Expensive calculation memoized
  const totalPrice = useMemo(() => {
    return filteredProducts.reduce((sum, p) => sum + p.price, 0);
  }, [filteredProducts]);

  return (
    <div>
      <p>Total: \${totalPrice.toFixed(2)}</p>
      <ul>
        {filteredProducts.map((p) => (
          <li key={p.id}>
            {p.name} - \${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'useMemo receives a function that computes a value and a dependency array. The computation only re-runs when products or searchTerm changes. On other renders (e.g., unrelated state changes in the parent), the cached result is returned instantly. This is valuable when filtering, sorting, or transforming large datasets.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useCallback: Stabilizing Function References',
      code: `import { useState, useCallback, memo } from 'react';

// Memoized child: only re-renders when props change
const SearchInput = memo(function SearchInput({ value, onChange }) {
  console.log('SearchInput rendered');
  return <input value={value} onChange={onChange} placeholder="Search..." />;
});

const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete }) {
  console.log('TodoItem rendered:', todo.text);
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Build app', done: false },
  ]);
  const [search, setSearch] = useState('');

  // useCallback ensures these functions keep the same reference
  // across renders, so memo'd children don't re-render unnecessarily
  const handleToggle = useCallback((id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredTodos = todos.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SearchInput value={search} onChange={handleSearchChange} />
      <ul>
        {filteredTodos.map((todo) => (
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
      explanation:
        'useCallback returns the same function reference as long as dependencies have not changed. This is essential when passing callbacks to memoized children (wrapped in React.memo). Without useCallback, each render creates new function references, causing all memoized children to re-render. Note the use of functional state updates (setTodos(prev => ...)) so the callback has no dependency on the current todos state.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useMemo for Referential Equality',
      code: `import { useMemo, memo } from 'react';

const ChartComponent = memo(function ChartComponent({ config }) {
  console.log('Chart re-rendered');
  // Imagine an expensive chart library rendering here
  return <div>Chart with {config.data.length} data points</div>;
});

function Dashboard({ rawData, theme }) {
  // Without useMemo: new object on every render breaks ChartComponent memo
  const chartConfig = useMemo(
    () => ({
      data: rawData.map((d) => ({ x: d.date, y: d.value })),
      color: theme === 'dark' ? '#fff' : '#000',
      showGrid: true,
    }),
    [rawData, theme]
  );

  return <ChartComponent config={chartConfig} />;
}`,
      explanation:
        'useMemo is not only for expensive computations; it also preserves referential equality for objects and arrays passed to memoized children. Without useMemo, a new config object would be created on every render, making React.memo on ChartComponent useless because the shallow comparison would always see a different reference.',
    },
    {
      type: 'warning',
      body: 'Do not wrap every value in useMemo or every function in useCallback. Memoization itself has a cost: React must store the previous value, the dependencies, and compare them each render. For simple values or components that are cheap to render, the overhead of memoization can exceed the savings. Profile before optimizing.',
    },
    {
      type: 'text',
      body: 'Quick reference: useMemo(() => computeValue(), [deps]) caches a computed value. useCallback(fn, [deps]) caches a function reference. useCallback(fn, [deps]) is equivalent to useMemo(() => fn, [deps]). Use useMemo when you need a stable value or want to avoid an expensive recalculation. Use useCallback when you need a stable function reference, typically for event handlers passed to memoized children or as effect dependencies.',
    },
    {
      type: 'tip',
      body: 'When using useCallback, prefer functional state updates (e.g., setCount(prev => prev + 1)) over referencing the state variable directly. This lets you use an empty dependency array since the callback does not close over the current state value, keeping the function reference stable.',
    },
  ],
  quiz: [
    {
      id: 'usememo-usecallback-q1',
      difficulty: 'basic',
      question: 'What is the primary difference between useMemo and useCallback?',
      options: [
        'useMemo is for class components; useCallback is for function components',
        'useMemo caches the result of calling a function; useCallback caches the function itself',
        'useMemo runs synchronously; useCallback runs asynchronously',
        'There is no difference; they are aliases for each other',
      ],
      correctIndex: 1,
      explanation:
        'useMemo(() => expensiveCalculation(), deps) runs the function and caches its return value. useCallback(fn, deps) caches the function reference itself without calling it. useCallback(fn, deps) is essentially shorthand for useMemo(() => fn, deps).',
    },
    {
      id: 'usememo-usecallback-q2',
      difficulty: 'intermediate',
      question: 'Why is useCallback commonly paired with React.memo?',
      options: [
        'useCallback makes functions run faster',
        'React.memo requires all props to be wrapped in useCallback',
        'useCallback provides a stable function reference so the shallow comparison in React.memo does not see a new prop on every render',
        'useCallback automatically wraps child components in React.memo',
      ],
      correctIndex: 2,
      explanation:
        'React.memo uses shallow comparison. Without useCallback, inline handlers create a new function reference each render, so memo sees changed props and re-renders the child. useCallback preserves the same reference across renders, allowing memo to skip re-renders when only the callback prop would otherwise trigger one.',
    },
    {
      id: 'usememo-usecallback-q3',
      difficulty: 'intermediate',
      question: 'What happens when a dependency in the useMemo dependency array changes?',
      options: [
        'useMemo throws an error',
        'The memoized value is recalculated by running the factory function again',
        'The component unmounts and remounts',
        'React skips the render cycle entirely',
      ],
      correctIndex: 1,
      explanation:
        'When any value in the dependency array changes between renders (compared with Object.is), useMemo runs the factory function again and caches the new result. If no dependencies change, it returns the previously cached value without calling the function.',
    },
    {
      id: 'usememo-usecallback-q4',
      difficulty: 'advanced',
      question: 'Why is using a functional state update (e.g., setCount(prev => prev + 1)) inside useCallback advantageous?',
      options: [
        'Functional updates are faster than direct updates',
        'It allows the useCallback dependency array to be empty since the callback does not close over the state variable, keeping the function reference maximally stable',
        'React requires functional updates inside useCallback',
        'It prevents the state from being updated more than once per render',
      ],
      correctIndex: 1,
      explanation:
        'If a callback uses the state variable directly (e.g., setCount(count + 1)), count must be listed as a dependency, causing a new callback on every state change. Functional updates receive the current state as an argument, so the callback does not depend on the outer count variable and can use an empty dependency array.',
    },
  ],
};

export default topic;
