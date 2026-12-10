const topic = {
  id: 'usememo',
  title: 'useMemo',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'useMemo caches the result of an expensive computation between re-renders. It recalculates the value only when one of its dependencies changes. This is useful for skipping costly recalculations and maintaining referential equality for objects and arrays passed to child components.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Memoizing an Expensive Computation',
      code: `import { useState, useMemo } from 'react';

function FilteredList({ items }) {
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  // Without useMemo: runs on every render, even when only sortOrder changes
  // const filtered = items.filter(item =>
  //   item.name.toLowerCase().includes(query.toLowerCase())
  // );

  // With useMemo: only recalculates when items or query change
  const filtered = useMemo(() => {
    console.log('Filtering...'); // Only logs when items or query change
    return items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  const sorted = useMemo(() => {
    console.log('Sorting...');
    return [...filtered].sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [filtered, sortOrder]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <button onClick={() => setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'))}>
        Sort: {sortOrder}
      </button>
      <ul>
        {sorted.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation: 'useMemo takes a factory function and a dependency array. The factory runs on the initial render and reruns only when a dependency changes. Here, filtering reruns only when items or query change, and sorting reruns only when the filtered list or sortOrder changes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Referential Equality for Child Props',
      code: `import { useState, useMemo, memo } from 'react';

const ExpensiveChart = memo(function ExpensiveChart({ data, config }) {
  console.log('Chart rendered');
  return (
    <div>
      <p>Rendering chart with {data.length} data points</p>
      <p>Theme: {config.theme}</p>
    </div>
  );
});

function Dashboard() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');

  // Without useMemo: new array and object on every render
  // defeats React.memo on ExpensiveChart
  // const chartData = rawData.map(d => ({ ...d, adjusted: d.value * 1.1 }));
  // const chartConfig = { theme, showGrid: true };

  // With useMemo: same references when dependencies haven't changed
  const chartData = useMemo(
    () => [
      { x: 1, y: 10 },
      { x: 2, y: 20 },
      { x: 3, y: 30 },
    ],
    [] // Static data, never changes
  );

  const chartConfig = useMemo(
    () => ({ theme, showGrid: true }),
    [theme]
  );

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Clicks: {count}
      </button>
      <button onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
        Toggle Theme
      </button>
      {/* Chart won't re-render when count changes */}
      <ExpensiveChart data={chartData} config={chartConfig} />
    </div>
  );
}`,
      explanation: 'React.memo skips re-rendering when props are shallowly equal. Without useMemo, new objects and arrays are created on every render, causing React.memo to see different references and re-render anyway. useMemo preserves the same reference when dependencies are unchanged.',
    },
    {
      type: 'warning',
      body: 'Do not wrap every value in useMemo. The memoization itself has a cost: storing the previous value, comparing dependencies, and the overhead of the hook call. Only memoize when you have measured a performance problem or need referential equality.',
    },
    {
      type: 'text',
      body: 'Common situations where useMemo is appropriate: filtering or sorting large lists, complex mathematical calculations, creating objects or arrays passed to memoized child components, and deriving expensive computed values from state or props.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'When NOT to Use useMemo',
      code: `function UserCard({ user }) {
  // DON'T: simple string concatenation is cheap
  // const fullName = useMemo(
  //   () => \`\${user.firstName} \${user.lastName}\`,
  //   [user.firstName, user.lastName]
  // );
  const fullName = \`\${user.firstName} \${user.lastName}\`;

  // DON'T: trivial computation
  // const isAdult = useMemo(() => user.age >= 18, [user.age]);
  const isAdult = user.age >= 18;

  // DON'T: primitive values (already referentially stable)
  // const doubled = useMemo(() => user.score * 2, [user.score]);
  const doubled = user.score * 2;

  // DO: expensive computation on a large dataset
  const stats = useMemo(() => {
    return user.transactions.reduce(
      (acc, t) => ({
        total: acc.total + t.amount,
        count: acc.count + 1,
        max: Math.max(acc.max, t.amount),
        min: Math.min(acc.min, t.amount),
      }),
      { total: 0, count: 0, max: -Infinity, min: Infinity }
    );
  }, [user.transactions]);

  return (
    <div>
      <h2>{fullName}</h2>
      <p>Adult: {String(isAdult)}</p>
      <p>Score x2: {doubled}</p>
      <p>Total spent: \${stats.total}</p>
    </div>
  );
}`,
      explanation: 'Cheap operations like string concatenation, boolean checks, and arithmetic on primitives do not benefit from useMemo. The hook overhead can actually make them slower. Reserve useMemo for operations that iterate over large data sets or produce non-primitive values needed for referential equality.',
    },
    {
      type: 'tip',
      body: 'Profile first, optimize second. Use the React DevTools Profiler to identify components that render slowly before adding useMemo. Premature memoization adds complexity without measurable benefit.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Memoizing Derived Data with Multiple Dependencies',
      code: `import { useState, useMemo } from 'react';

function ProductTable({ products }) {
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => category === 'all' || p.category === category)
      .filter(p => p.price >= minPrice && p.price <= maxPrice);
  }, [products, category, minPrice, maxPrice]);

  const summary = useMemo(() => {
    if (filteredProducts.length === 0) return null;
    const prices = filteredProducts.map(p => p.price);
    return {
      count: filteredProducts.length,
      avgPrice: prices.reduce((a, b) => a + b, 0) / prices.length,
      cheapest: Math.min(...prices),
      mostExpensive: Math.max(...prices),
    };
  }, [filteredProducts]);

  const categories = useMemo(
    () => ['all', ...new Set(products.map(p => p.category))],
    [products]
  );

  return (
    <div>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <input
        type="number"
        value={minPrice}
        onChange={e => setMinPrice(Number(e.target.value))}
      />
      <input
        type="number"
        value={maxPrice}
        onChange={e => setMaxPrice(Number(e.target.value))}
      />
      {summary && (
        <div>
          <p>{summary.count} products, avg \${summary.avgPrice.toFixed(2)}</p>
        </div>
      )}
      <ul>
        {filteredProducts.map(p => (
          <li key={p.id}>{p.name} - \${p.price}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation: 'useMemo values can depend on other memoized values, forming a computation chain. Here, summary depends on filteredProducts, which depends on the raw products and filters. Each level only recalculates when its specific inputs change.',
    },
  ],
  quiz: [
    {
      id: 'usememo-q1',
      difficulty: 'basic',
      question: 'What does useMemo do?',
      options: [
        'It memoizes a callback function so it is not recreated on every render',
        'It caches the result of a computation and only recalculates when dependencies change',
        'It prevents a component from re-rendering',
        'It stores a value that persists across renders without causing re-renders',
      ],
      correctIndex: 1,
      explanation: 'useMemo takes a factory function and dependencies. It runs the factory on the first render and caches the result. On subsequent renders, it only re-runs the factory if a dependency has changed.',
    },
    {
      id: 'usememo-q2',
      difficulty: 'intermediate',
      question: 'Why might you use useMemo to create an object passed to a React.memo child?',
      options: [
        'React.memo requires all props to be memoized',
        'Without useMemo, a new object reference is created each render, causing React.memo to always re-render the child',
        'useMemo makes the object immutable',
        'It prevents the child from modifying the object',
      ],
      correctIndex: 1,
      explanation: 'React.memo does a shallow comparison of props. If you pass { theme: "dark" } as a prop, each render creates a new object reference even if the content is identical. React.memo sees a different reference and re-renders. useMemo preserves the same reference when dependencies have not changed.',
    },
    {
      id: 'usememo-q3',
      difficulty: 'intermediate',
      question: 'Which of these is NOT a good use case for useMemo?',
      options: [
        'Filtering a list of 10,000 items',
        'Computing a full name from firstName and lastName strings',
        'Creating a config object passed to a memoized child component',
        'Running a complex aggregation over a large data array',
      ],
      correctIndex: 1,
      explanation: 'String concatenation is extremely cheap. The overhead of useMemo (storing the cache, comparing dependencies) can actually be more expensive than just concatenating two strings. Reserve useMemo for expensive computations or referential equality needs.',
    },
    {
      id: 'usememo-q4',
      difficulty: 'advanced',
      question: 'What guarantee does React make about the cached value from useMemo?',
      options: [
        'The cached value will never be recalculated unless a dependency changes',
        'React may discard the cached value and recalculate it even if dependencies have not changed',
        'The cached value is stored in a ref and persists across component remounts',
        'The cached value is shared across all instances of the same component',
      ],
      correctIndex: 1,
      explanation: 'React documentation states that useMemo is a performance optimization, not a semantic guarantee. React may choose to discard cached values (for example, to free memory for offscreen components). Your code should still work correctly without useMemo; it should only affect performance.',
    },
  ],
};

export default topic;
