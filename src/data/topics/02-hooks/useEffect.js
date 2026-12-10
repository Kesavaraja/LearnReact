const topic = {
  id: 'useeffect',
  title: 'useEffect',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'useEffect lets you synchronize a component with an external system. It runs side effects after React has committed changes to the DOM. Think of it as a way to "step outside" the React rendering model to interact with browser APIs, network requests, subscriptions, or the DOM directly.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Side Effect',
      code: `import { useState, useEffect } from 'react';

function DocumentTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This runs after every render
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Click me</button>
    </div>
  );
}`,
      explanation: 'Without a dependency array, the effect runs after every render. The callback fires after React updates the DOM, so it is safe to read DOM measurements or update the document title here.',
    },
    {
      type: 'text',
      body: 'The dependency array controls when the effect re-runs. React compares each dependency with its previous value using Object.is(). If all values are the same, the effect is skipped.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Dependency Array Patterns',
      code: `function EffectPatterns({ userId }) {
  const [user, setUser] = useState(null);

  // 1. Runs on EVERY render (no dependency array)
  useEffect(() => {
    console.log('Rendered');
  });

  // 2. Runs ONCE on mount (empty dependency array)
  useEffect(() => {
    console.log('Component mounted');
  }, []);

  // 3. Runs when userId changes
  useEffect(() => {
    console.log(\`Fetching user \${userId}\`);
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]);

  return <div>{user ? user.name : 'Loading...'}</div>;
}`,
      explanation: 'Pattern 1 runs after every render. Pattern 2 runs only once when the component mounts. Pattern 3 runs on mount and again whenever userId changes. Choose the pattern that matches when your effect should re-synchronize.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Cleanup Function',
      code: `function ChatRoom({ roomId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });
    connection.connect();

    // Cleanup runs before the effect re-runs and on unmount
    return () => {
      connection.disconnect();
    };
  }, [roomId]);

  return (
    <ul>
      {messages.map((msg, i) => (
        <li key={i}>{msg.text}</li>
      ))}
    </ul>
  );
}`,
      explanation: 'The cleanup function returned from useEffect is called before the effect re-runs with new dependencies and when the component unmounts. This prevents memory leaks from subscriptions, timers, and event listeners.',
    },
    {
      type: 'warning',
      body: 'Every value from the component scope that changes over time and is used inside the effect must be in the dependency array. Omitting dependencies leads to stale closures where the effect reads outdated values.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Stale Closure Problem',
      code: `function StaleClosureDemo() {
  const [count, setCount] = useState(0);

  // BUG: count is stale inside the interval callback
  useEffect(() => {
    const id = setInterval(() => {
      console.log(\`Count is: \${count}\`); // Always logs 0!
      setCount(count + 1); // Always sets to 1!
    }, 1000);
    return () => clearInterval(id);
  }, []); // count is missing from deps

  // FIX 1: Add count to dependency array
  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [count]); // Clears and recreates interval each time

  // FIX 2: Use functional update (preferred)
  useEffect(() => {
    const id = setInterval(() => {
      setCount(prev => prev + 1); // Always has latest value
    }, 1000);
    return () => clearInterval(id);
  }, []); // No dependency needed

  return <p>Count: {count}</p>;
}`,
      explanation: 'The stale closure bug happens when an effect closes over a value that never updates. Fix 1 re-runs the effect when count changes (creates a new interval each time). Fix 2 uses a functional updater so the callback does not need to reference count at all.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Data Fetching with Race Condition Handling',
      code: `function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchUser() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();

        if (!cancelled) {
          setUser(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchUser();

    return () => {
      cancelled = true; // Prevent state updates after unmount
    };
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <h1>{user.name}</h1>;
}`,
      explanation: 'The cancelled flag prevents setting state after the component unmounts or after a new request starts. Without it, rapidly changing userId can cause responses to arrive out of order, displaying the wrong user.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using AbortController for Fetch Cancellation',
      code: `function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, {
      signal: controller.signal,
    })
      .then(res => res.json())
      .then(data => setResults(data))
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Search failed:', err);
        }
      });

    return () => controller.abort();
  }, [query]);

  return (
    <ul>
      {results.map(item => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  );
}`,
      explanation: 'AbortController is the modern way to cancel fetch requests. When the query changes, the cleanup function aborts the previous request. The catch block ignores AbortError since it is expected behavior.',
    },
    {
      type: 'tip',
      body: 'In React 18 Strict Mode during development, effects mount, unmount, and remount. This helps you find bugs with missing cleanup. If your effect breaks on remount, you likely need a cleanup function.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Event Listener Cleanup',
      code: `function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Empty deps: subscribe once on mount

  return (
    <p>
      Window: {size.width} x {size.height}
    </p>
  );
}`,
      explanation: 'Global event listeners must be cleaned up to prevent memory leaks. The cleanup function removes the listener when the component unmounts. The empty dependency array means we subscribe once on mount.',
    },
    {
      type: 'warning',
      body: 'Do not suppress the exhaustive-deps ESLint rule. It exists to catch real bugs. If you think a dependency should be excluded, restructure your code: move functions inside the effect, use functional state updates, or extract the value with useRef.',
    },
  ],
  quiz: [
    {
      id: 'useeffect-q1',
      difficulty: 'basic',
      question: 'When does a useEffect with an empty dependency array run?',
      options: [
        'Before the component renders',
        'After every render',
        'Only once after the initial render',
        'Only when a state variable changes',
      ],
      correctIndex: 2,
      explanation: 'An empty dependency array [] tells React there are no dependencies to watch, so the effect runs only once after the initial render (on mount) and the cleanup runs on unmount.',
    },
    {
      id: 'useeffect-q2',
      difficulty: 'intermediate',
      question: 'What is the purpose of the cleanup function returned from useEffect?',
      options: [
        'To reset the component state to initial values',
        'To cancel subscriptions, timers, and pending requests before the effect re-runs or on unmount',
        'To run code before the component renders',
        'To force a re-render of the component',
      ],
      correctIndex: 1,
      explanation: 'The cleanup function runs before the effect re-executes with new dependencies and when the component unmounts. Its purpose is to tear down the previous effect: cancel network requests, remove event listeners, and clear timers.',
    },
    {
      id: 'useeffect-q3',
      difficulty: 'intermediate',
      question: 'What happens if you omit a variable from the dependency array that is used inside the effect?',
      options: [
        'React will throw an error',
        'The effect will always use the initial value of that variable (stale closure)',
        'The variable will be automatically tracked',
        'The component will not render',
      ],
      correctIndex: 1,
      explanation: 'Omitting a dependency creates a stale closure. The effect captures the value from the render when it was created and never sees updated values. This is a common source of bugs and is caught by the exhaustive-deps ESLint rule.',
    },
    {
      id: 'useeffect-q4',
      difficulty: 'advanced',
      question: 'How does AbortController solve the race condition in data fetching effects?',
      options: [
        'It prevents the component from re-rendering until the fetch completes',
        'It queues fetch requests to run one at a time',
        'It cancels the in-flight request when the effect cleans up, preventing stale responses from updating state',
        'It caches responses so the same request is never made twice',
      ],
      correctIndex: 2,
      explanation: 'When a dependency changes, the cleanup function calls controller.abort(), which cancels the pending HTTP request. The fetch promise rejects with an AbortError that is caught and ignored. This ensures only the response for the current dependencies is applied to state.',
    },
  ],
};

export default topic;
