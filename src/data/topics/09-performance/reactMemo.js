const topic = {
  id: 'react-memo',
  title: 'React.memo',
  section: 'performance',
  sectionTitle: 'Performance Optimization',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'React.memo is a higher-order component that memoizes a functional component. It prevents re-renders when the props have not changed, comparing old and new props using a shallow equality check. This is useful for components that are expensive to render and receive the same props frequently, especially child components of parents that re-render often.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic React.memo Usage',
      code: `import { useState, memo } from 'react';

// Without memo: ExpensiveList re-renders every time App re-renders,
// even if "items" hasn't changed
const ExpensiveList = memo(function ExpensiveList({ items }) {
  console.log('ExpensiveList rendered');

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {/* Imagine complex rendering logic here */}
          {item.name} - {item.description}
        </li>
      ))}
    </ul>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [items] = useState([
    { id: 1, name: 'Item A', description: 'First item' },
    { id: 2, name: 'Item B', description: 'Second item' },
  ]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      {/* ExpensiveList will NOT re-render when count changes,
          because items is the same reference */}
      <ExpensiveList items={items} />
    </div>
  );
}`,
      explanation:
        'When App re-renders because count changes, React.memo compares the previous items prop with the new one using shallow equality (Object.is). Since items is the same array reference (defined with useState), the comparison returns true and ExpensiveList skips the re-render entirely.',
    },
    {
      type: 'warning',
      body: 'React.memo uses shallow comparison by default. If you pass a new object or array literal as a prop on every render (e.g., style={{ color: "red" }} or items={[...filteredItems]}), the reference changes each time and memo provides no benefit. Use useMemo to stabilize these values.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Custom Comparison Function',
      code: `import { memo } from 'react';

// Custom comparison: only re-render if specific props change
const UserCard = memo(
  function UserCard({ user, theme, onSelect }) {
    console.log('UserCard rendered for:', user.name);

    return (
      <div
        className={\`card \${theme}\`}
        onClick={() => onSelect(user.id)}
      >
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>Last login: {user.lastLogin}</p>
      </div>
    );
  },
  // arePropsEqual: return true to SKIP re-render, false to re-render
  (prevProps, nextProps) => {
    // Only re-render if user id or theme changes
    // Ignore lastLogin and onSelect changes for performance
    return (
      prevProps.user.id === nextProps.user.id &&
      prevProps.user.name === nextProps.user.name &&
      prevProps.user.email === nextProps.user.email &&
      prevProps.theme === nextProps.theme
    );
  }
);`,
      explanation:
        'The second argument to React.memo is a custom comparison function. It receives previous and next props and returns true if the component should skip re-rendering (props are "equal"). Use this when you want to ignore certain prop changes (like frequently changing timestamps or callback references) or compare nested properties.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Common Pitfall: Breaking Memoization',
      code: `import { useState, memo, useCallback, useMemo } from 'react';

const ChildComponent = memo(function ChildComponent({ onClick, style, data }) {
  console.log('ChildComponent rendered');
  return (
    <div style={style} onClick={onClick}>
      {data.map((d) => <span key={d}>{d}</span>)}
    </div>
  );
});

// BAD: memo is broken because new references are created every render
function BadParent() {
  const [count, setCount] = useState(0);

  return (
    <ChildComponent
      onClick={() => console.log('clicked')}   // New function every render
      style={{ padding: 10 }}                   // New object every render
      data={[1, 2, 3]}                          // New array every render
    />
  );
}

// GOOD: stable references preserve memoization
function GoodParent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);

  const style = useMemo(() => ({ padding: 10 }), []);

  const data = useMemo(() => [1, 2, 3], []);

  return (
    <ChildComponent onClick={handleClick} style={style} data={data} />
  );
}`,
      explanation:
        'Inline functions, objects, and arrays create new references on every render, defeating React.memo. Use useCallback for functions, useMemo for objects and arrays, or lift them outside the component if they are truly static. Without stable references, the shallow comparison always sees new props.',
    },
    {
      type: 'tip',
      body: 'Do not wrap every component in React.memo. Memoization has a cost: React must store the previous props and run the comparison on every render. For simple components or components that almost always receive new props, memo adds overhead without benefit. Profile first, optimize second.',
    },
    {
      type: 'text',
      body: 'When to use React.memo: (1) The component renders often with the same props. (2) The component is expensive to render (large lists, complex calculations, deep trees). (3) The parent re-renders frequently but the child props rarely change. When NOT to use React.memo: (1) The component is simple and cheap to render. (2) Props change on almost every render. (3) You have not measured a performance problem.',
    },
  ],
  quiz: [
    {
      id: 'react-memo-q1',
      difficulty: 'basic',
      question: 'What does React.memo do?',
      options: [
        'It caches the return value of a function call',
        'It prevents a functional component from re-rendering when its props have not changed',
        'It stores component state in memory permanently',
        'It memoizes the result of an API call',
      ],
      correctIndex: 1,
      explanation:
        'React.memo is a higher-order component that wraps a functional component and skips re-rendering it if the new props are shallowly equal to the previous props. This is a render optimization, not a general-purpose memoization utility.',
    },
    {
      id: 'react-memo-q2',
      difficulty: 'intermediate',
      question: 'Why does passing onClick={() => doSomething()} as a prop break React.memo?',
      options: [
        'Arrow functions are not valid React props',
        'A new function reference is created on every parent render, so the shallow comparison sees it as a changed prop',
        'React.memo does not compare function props',
        'onClick handlers bypass the memo comparison',
      ],
      correctIndex: 1,
      explanation:
        'Inline arrow functions create a brand-new function object on every render. Since React.memo uses shallow comparison (Object.is), the new function reference is not equal to the previous one, so the memoized component re-renders. Use useCallback to create a stable reference.',
    },
    {
      id: 'react-memo-q3',
      difficulty: 'intermediate',
      question: 'In a custom comparison function for React.memo, what does returning true mean?',
      options: [
        'The component should re-render',
        'The component should NOT re-render because the props are considered equal',
        'The component should unmount',
        'An error occurred during comparison',
      ],
      correctIndex: 1,
      explanation:
        'The custom comparison function returns true when props are "equal" (no re-render needed) and false when props have changed (re-render). This is the opposite of shouldComponentUpdate in class components, which returns true to allow re-rendering.',
    },
    {
      id: 'react-memo-q4',
      difficulty: 'advanced',
      question: 'When is React.memo likely to HURT performance instead of helping?',
      options: [
        'When the component renders a large list of items',
        'When the component is simple and its props change on almost every render, making the comparison an added cost with no skipped renders',
        'When the component has no props',
        'When the component uses useState internally',
      ],
      correctIndex: 1,
      explanation:
        'React.memo adds overhead: it stores the previous props and runs a comparison on every render. If the props change on nearly every render, the comparison always fails and the component re-renders anyway, making memo strictly more expensive than not using it. It is most beneficial for components with expensive renders and stable props.',
    },
  ],
};

export default topic;
