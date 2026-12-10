const topic = {
  id: 'render-props',
  title: 'Render Props Pattern',
  section: 'component-patterns',
  sectionTitle: 'Component Patterns',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'The render prop pattern is a technique for sharing code between React components using a prop whose value is a function. A component with a render prop takes a function that returns a React element and calls it instead of implementing its own render logic. This allows the consumer to control what gets rendered while the provider component manages the behavior or state.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Render Prop Pattern',
      code: `// Provider component with a render prop
function Toggle({ render }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((prev) => !prev);

  // Call the render function, passing state and handlers
  return render({ on, toggle });
}

// Consumer decides what to render
function App() {
  return (
    <Toggle
      render={({ on, toggle }) => (
        <div>
          <p>The light is {on ? 'ON' : 'OFF'}</p>
          <button onClick={toggle}>Toggle</button>
        </div>
      )}
    />
  );
}`,
      explanation:
        'The Toggle component manages the on/off state internally but delegates rendering to the consumer via the render prop. The consumer receives the current state and a toggle function, then decides how to present the UI.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Function as Children (children render prop)',
      code: `import { useState, useEffect } from 'react';

// Using children as the render function
function MouseTracker({ children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Call children as a function
  return children(position);
}

// Usage — more natural JSX syntax
function App() {
  return (
    <MouseTracker>
      {({ x, y }) => (
        <div>
          <h1>Move your mouse</h1>
          <p>
            Position: ({x}, {y})
          </p>
          <div
            style={{
              position: 'fixed',
              left: x - 10,
              top: y - 10,
              width: 20,
              height: 20,
              borderRadius: '50%',
              background: 'red',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}
    </MouseTracker>
  );
}`,
      explanation:
        'Instead of a named render prop, this uses children as a function. The component calls this.props.children(data) or children(data). This is sometimes called "function as children" or "child render prop" and reads more naturally in JSX.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Practical Example: Data Fetcher',
      code: `import { useState, useEffect } from 'react';

function DataFetcher({ url, children }) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ data: null, loading: false, error });
      });

    return () => { cancelled = true; };
  }, [url]);

  return children(state);
}

// Usage — consumer handles all rendering
function UserProfile({ userId }) {
  return (
    <DataFetcher url={\`/api/users/\${userId}\`}>
      {({ data, loading, error }) => {
        if (loading) return <p>Loading...</p>;
        if (error) return <p>Error: {error.message}</p>;
        return (
          <div>
            <h2>{data.name}</h2>
            <p>{data.email}</p>
          </div>
        );
      }}
    </DataFetcher>
  );
}`,
      explanation:
        'DataFetcher encapsulates the fetching logic and exposes the loading/error/data state through a render prop. Different consumers can render completely different UIs for the same data source.',
    },
    {
      type: 'text',
      body: 'Render props vs custom hooks: In modern React, custom hooks have largely replaced the render prop pattern for sharing stateful logic. A useMouse() hook is simpler than a <MouseTracker> render prop component. However, render props still have value when you need to conditionally render wrapper elements or when the shared logic involves rendering specific JSX structures (like animation wrappers or layout containers).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Render Prop vs Custom Hook Comparison',
      code: `// RENDER PROP approach
function WindowSize({ children }) {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return children(size);
}

// Usage:
// <WindowSize>
//   {({ width }) => <p>Width: {width}px</p>}
// </WindowSize>

// CUSTOM HOOK approach (preferred for pure logic)
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

// Usage:
// const { width } = useWindowSize();
// return <p>Width: {width}px</p>;`,
      explanation:
        'The custom hook version is more concise and avoids the nesting that render props introduce. For sharing behavior and state logic, hooks are the modern standard. Use render props when you need to share a rendering structure, not just data.',
    },
    {
      type: 'warning',
      body: 'Be cautious about defining render prop functions inline inside JSX when using React.memo or PureComponent on the child. An inline function creates a new reference every render, which defeats shallow comparison optimizations. Extract the render function to a stable reference if performance is a concern.',
    },
    {
      type: 'tip',
      body: 'Libraries like Downshift, React Motion, and Formik historically used render props extensively. Many have since added hook-based APIs as alternatives. When evaluating a library, prefer the hook API if available, but understand render props so you can read older codebases.',
    },
  ],
  quiz: [
    {
      id: 'render-props-q1',
      difficulty: 'basic',
      question: 'What is a render prop in React?',
      options: [
        'A special prop that only accepts JSX elements',
        'A prop whose value is a function that returns React elements',
        'The render() method required in class components',
        'A prop that controls whether a component is visible',
      ],
      correctIndex: 1,
      explanation:
        'A render prop is a prop (commonly named "render" or using "children") whose value is a function. The component calls this function and uses its return value as its rendered output, allowing the consumer to control what is rendered.',
    },
    {
      id: 'render-props-q2',
      difficulty: 'intermediate',
      question:
        'What is the "function as children" variation of the render prop pattern?',
      options: [
        'Passing a function as the children prop instead of a named render prop',
        'Using React.Children.map to iterate over child components',
        'Defining child components as arrow functions',
        'Rendering children conditionally based on a boolean prop',
      ],
      correctIndex: 0,
      explanation:
        'Instead of <Component render={(data) => ...} />, you can use <Component>{(data) => ...}</Component>. The component calls props.children(data) internally. This reads more naturally in JSX.',
    },
    {
      id: 'render-props-q3',
      difficulty: 'intermediate',
      question:
        'In modern React, what has largely replaced render props for sharing stateful logic?',
      options: [
        'Higher-Order Components',
        'Redux middleware',
        'Custom hooks',
        'Context providers',
      ],
      correctIndex: 2,
      explanation:
        'Custom hooks provide a simpler, flatter way to share stateful logic between components without the nesting that render props introduce. For pure logic sharing, hooks are preferred. Render props still have value when rendering structure needs to be shared.',
    },
    {
      id: 'render-props-q4',
      difficulty: 'advanced',
      question:
        'Why can inline render prop functions be problematic with React.memo?',
      options: [
        'Inline functions cause syntax errors inside JSX',
        'React.memo cannot wrap components that use render props',
        'A new function reference is created each render, defeating shallow comparison optimization',
        'Inline functions are not valid as prop values in React',
      ],
      correctIndex: 2,
      explanation:
        'React.memo performs a shallow comparison of props. An inline arrow function creates a new reference on every render, so the comparison always fails and the component always re-renders. To fix this, extract the render function or use useCallback.',
    },
  ],
};

export default topic;
