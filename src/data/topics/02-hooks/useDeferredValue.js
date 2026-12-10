const topic = {
  id: 'usedeferredvalue',
  title: 'useDeferredValue',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'advanced',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'useDeferredValue lets you defer updating a part of the UI. It accepts a value and returns a deferred copy of it that lags behind during urgent updates. This is useful when you want the input to respond immediately but delay an expensive re-render of results that depend on that input.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic useDeferredValue',
      code: `import { useState, useDeferredValue, useMemo } from 'react';

function SearchPage() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // This expensive filtering uses the deferred value
  const results = useMemo(() => {
    // Simulate searching through a large dataset
    return generateResults(deferredQuery);
  }, [deferredQuery]);

  const isStale = query !== deferredQuery;

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <div style={{ opacity: isStale ? 0.6 : 1 }}>
        <p>Showing results for: {deferredQuery}</p>
        <ul>
          {results.map(item => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function generateResults(query) {
  if (!query) return [];
  const results = [];
  for (let i = 0; i < 5000; i++) {
    if (\`Item \${i}\`.toLowerCase().includes(query.toLowerCase())) {
      results.push({ id: i, name: \`Item \${i}\` });
    }
  }
  return results;
}`,
      explanation: 'query updates immediately with every keystroke (keeping the input responsive). deferredQuery trails behind: React first renders with the old deferredQuery, then re-renders in the background with the new value. Comparing the two lets you show a stale indicator.',
    },
    {
      type: 'text',
      body: 'useDeferredValue works by telling React that re-renders caused by the deferred value are low priority and can be interrupted by more urgent updates like typing. It is similar to debouncing, but it is integrated with React and automatically adjusts to the device speed.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Comparison: useDeferredValue vs useTransition',
      code: `import { useState, useDeferredValue, useTransition, useMemo } from 'react';

// Approach 1: useDeferredValue
// Use when you don't control the state update (e.g., value comes from props)
function ResultsWithDeferred({ query }) {
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(
    () => expensiveFilter(deferredQuery),
    [deferredQuery]
  );

  return (
    <ul style={{ opacity: query !== deferredQuery ? 0.5 : 1 }}>
      {results.map(r => <li key={r.id}>{r.name}</li>)}
    </ul>
  );
}

// Approach 2: useTransition
// Use when you control the state update
function SearchWithTransition() {
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    setQuery(e.target.value); // Urgent
    startTransition(() => {
      setSearchQuery(e.target.value); // Non-urgent
    });
  };

  const results = useMemo(
    () => expensiveFilter(searchQuery),
    [searchQuery]
  );

  return (
    <div>
      <input value={query} onChange={handleChange} />
      <ul style={{ opacity: isPending ? 0.5 : 1 }}>
        {results.map(r => <li key={r.id}>{r.name}</li>)}
      </ul>
    </div>
  );
}

function expensiveFilter(query) {
  if (!query) return [];
  const items = [];
  for (let i = 0; i < 10000; i++) {
    if (\`Product \${i}\`.includes(query)) {
      items.push({ id: i, name: \`Product \${i}\` });
    }
  }
  return items;
}`,
      explanation: 'useDeferredValue defers a value (useful when you receive the value as a prop and cannot control the update). useTransition wraps a state setter (useful when you own the state update). Both achieve the same goal: keeping urgent updates responsive while deferring expensive work.',
    },
    {
      type: 'tip',
      body: 'Use useDeferredValue when the value comes from outside your control (props, external state). Use useTransition when you own the state setter. The mental model is: useDeferredValue defers the consumer; useTransition defers the producer.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Deferred Value with Suspense',
      code: `import { useState, useDeferredValue, Suspense } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search users..."
      />
      <Suspense fallback={<p>Loading...</p>}>
        <div style={{ opacity: isStale ? 0.5 : 1 }}>
          <UserResults query={deferredQuery} />
        </div>
      </Suspense>
    </div>
  );
}

// In a real app, this might use a Suspense-compatible data fetching library
function UserResults({ query }) {
  if (!query) return <p>Type to search</p>;
  // Simulated: in practice, this would suspend while data loads
  const users = fetchUsersSync(query);
  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}

function fetchUsersSync(query) {
  return [
    { id: 1, name: \`User matching "\${query}" #1\` },
    { id: 2, name: \`User matching "\${query}" #2\` },
  ];
}`,
      explanation: 'When combined with Suspense, useDeferredValue prevents the fallback from showing during re-renders. React shows stale content (with the old deferred value) while loading new data in the background.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Debouncing vs useDeferredValue',
      code: `import { useState, useDeferredValue, useMemo, useEffect } from 'react';

// Traditional debounce approach
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

// Debounce: fixed delay, does NOT adapt to device
function SearchWithDebounce() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const results = useMemo(
    () => expensiveSearch(debouncedQuery),
    [debouncedQuery]
  );

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <ul>{results.map(r => <li key={r.id}>{r.name}</li>)}</ul>
    </div>
  );
}

// useDeferredValue: no fixed delay, adapts to device speed
function SearchWithDeferred() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(
    () => expensiveSearch(deferredQuery),
    [deferredQuery]
  );

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <ul style={{ opacity: query !== deferredQuery ? 0.5 : 1 }}>
        {results.map(r => <li key={r.id}>{r.name}</li>)}
      </ul>
    </div>
  );
}

function expensiveSearch(q) {
  if (!q) return [];
  return Array.from({ length: 100 }, (_, i) => ({
    id: i,
    name: \`Result \${i} for "\${q}"\`,
  }));
}`,
      explanation: 'Debouncing waits a fixed time before updating. useDeferredValue is adaptive: on fast devices it updates almost immediately, on slow devices it defers longer. useDeferredValue also integrates with React concurrent features and does not introduce an artificial delay.',
    },
    {
      type: 'warning',
      body: 'useDeferredValue only helps when the deferred value feeds into expensive rendering work (large lists, complex components). For network requests, you still need debouncing or throttling since useDeferredValue does not delay the request itself.',
    },
  ],
  quiz: [
    {
      id: 'usedeferredvalue-q1',
      difficulty: 'basic',
      question: 'What does useDeferredValue return?',
      options: [
        'A debounced version of the value with a fixed delay',
        'A deferred copy of the value that may lag behind during urgent updates',
        'A ref that holds the previous value',
        'A promise that resolves to the value',
      ],
      correctIndex: 1,
      explanation: 'useDeferredValue returns a copy of the value that React may delay updating. During urgent updates (like typing), the deferred value may still show the old value while React renders the update in the background.',
    },
    {
      id: 'usedeferredvalue-q2',
      difficulty: 'intermediate',
      question: 'When should you use useDeferredValue instead of useTransition?',
      options: [
        'When the value comes from props and you do not control the state update',
        'When you need to cancel async operations',
        'When you want a fixed delay before the update',
        'When you need to batch multiple state updates together',
      ],
      correctIndex: 0,
      explanation: 'useDeferredValue defers a value you receive (from props or external state). useTransition wraps a state setter you control. If you cannot modify how the value is set, useDeferredValue is the right choice.',
    },
    {
      id: 'usedeferredvalue-q3',
      difficulty: 'intermediate',
      question: 'How can you tell if the UI is showing stale content while a deferred update is processing?',
      options: [
        'useDeferredValue returns an isPending boolean as a second value',
        'Compare the original value with the deferred value: if they differ, the UI is stale',
        'React automatically adds a CSS class to stale elements',
        'You must use useTransition to check for pending state',
      ],
      correctIndex: 1,
      explanation: 'Unlike useTransition which provides isPending, useDeferredValue does not return a pending flag. You detect staleness by comparing: const isStale = query !== deferredQuery. When they differ, the deferred value has not caught up yet.',
    },
    {
      id: 'usedeferredvalue-q4',
      difficulty: 'advanced',
      question: 'How does useDeferredValue differ from a traditional debounce hook?',
      options: [
        'useDeferredValue always waits exactly 300ms before updating',
        'Debounce waits a fixed time; useDeferredValue adapts to device speed and integrates with React concurrent rendering',
        'useDeferredValue works on the server while debounce does not',
        'There is no meaningful difference; they are interchangeable',
      ],
      correctIndex: 1,
      explanation: 'A debounce hook delays the update by a fixed amount of time regardless of device capability. useDeferredValue has no fixed delay: on fast devices the deferred value updates almost immediately; on slow devices React defers longer. It also works with concurrent features like interruptible rendering.',
    },
  ],
};

export default topic;
