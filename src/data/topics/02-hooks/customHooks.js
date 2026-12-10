const topic = {
  id: 'custom-hooks',
  title: 'Custom Hooks',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Custom hooks are JavaScript functions whose names start with "use" that call other hooks. They let you extract and reuse stateful logic between components without changing the component hierarchy. Custom hooks are the primary mechanism for sharing behavior in modern React applications.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating a Custom Hook: useToggle',
      code: `import { useState, useCallback } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(prev => !prev);
  }, []);

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);

  return { value, toggle, setTrue, setFalse };
}

// Usage in a component
function DropdownMenu() {
  const { value: isOpen, toggle, setFalse: close } = useToggle(false);

  return (
    <div>
      <button onClick={toggle}>
        {isOpen ? 'Close' : 'Open'} Menu
      </button>
      {isOpen && (
        <ul>
          <li onClick={close}>Option 1</li>
          <li onClick={close}>Option 2</li>
          <li onClick={close}>Option 3</li>
        </ul>
      )}
    </div>
  );
}

function DarkModeToggle() {
  const { value: isDark, toggle } = useToggle(false);

  return (
    <div style={{ background: isDark ? '#333' : '#fff', color: isDark ? '#fff' : '#333' }}>
      <button onClick={toggle}>
        {isDark ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}`,
      explanation: 'useToggle encapsulates the common pattern of toggling a boolean. Each component that calls useToggle gets its own independent state. The hook returns an object with the value and actions, making it flexible for different use cases.',
    },
    {
      type: 'text',
      body: 'The rules of hooks apply to custom hooks: only call hooks at the top level (not inside loops, conditions, or nested functions), and only call hooks from React function components or other custom hooks.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useLocalStorage: Persistent State',
      code: `import { useState, useEffect, useCallback } from 'react';

function useLocalStorage(key, initialValue) {
  // Lazy initialization: read from localStorage on first render
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error);
      return initialValue;
    }
  });

  // Sync to localStorage whenever the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(\`Error writing localStorage key "\${key}":\`, error);
    }
  }, [key, storedValue]);

  // Listen for storage changes in other tabs
  useEffect(() => {
    function handleStorageChange(e) {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch {
          setStoredValue(e.newValue);
        }
      }
    }

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  const remove = useCallback(() => {
    localStorage.removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return [storedValue, setStoredValue, remove];
}

// Usage
function UserPreferences() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [fontSize, setFontSize] = useLocalStorage('fontSize', 16);

  return (
    <div style={{ fontSize }}>
      <p>Theme: {theme}</p>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      <button onClick={() => setFontSize(s => s + 2)}>Increase Font</button>
      <button onClick={() => setFontSize(s => s - 2)}>Decrease Font</button>
    </div>
  );
}`,
      explanation: 'useLocalStorage wraps useState with localStorage persistence. It reads the initial value from storage, writes back on changes, and even syncs across browser tabs via the storage event. The API mirrors useState for familiarity.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useFetch: Data Fetching Hook',
      code: `import { useState, useEffect, useRef, useCallback } from 'react';

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef(null);

  const fetchData = useCallback(async () => {
    // Cancel previous request
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
      }

      const json = await response.json();
      setData(json);
      setError(null);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
        setData(null);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [url]);

  useEffect(() => {
    fetchData();

    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, [fetchData]);

  return { data, error, loading, refetch: fetchData };
}

// Usage
function UserProfile({ userId }) {
  const { data: user, loading, error, refetch } = useFetch(
    \`https://jsonplaceholder.typicode.com/users/\${userId}\`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error} <button onClick={refetch}>Retry</button></p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <button onClick={refetch}>Refresh</button>
    </div>
  );
}`,
      explanation: 'useFetch handles the common data fetching pattern: loading state, error handling, request cancellation, and a refetch function. It cancels in-flight requests when the URL changes or the component unmounts, preventing race conditions.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useDebounce: Debouncing Values',
      code: `import { useState, useEffect } from 'react';

function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Usage: search input that waits for the user to stop typing
function SearchPage() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  // This effect only runs 500ms after the user stops typing
  useEffect(() => {
    if (!debouncedQuery) return;

    console.log(\`Searching for: \${debouncedQuery}\`);
    // fetch(\`/api/search?q=\${debouncedQuery}\`)...
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <p>Will search for: {debouncedQuery || '(type something)'}</p>
    </div>
  );
}

// Advanced: useDebounce for callbacks
function useDebouncedCallback(callback, delay = 300) {
  const callbackRef = useRef(callback);
  const timerRef = useRef(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedFn = useCallback((...args) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      callbackRef.current(...args);
    }, delay);
  }, [delay]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return debouncedFn;
}`,
      explanation: 'useDebounce delays updating a value until a specified time has passed since the last change. Each new change resets the timer. This reduces expensive operations (API calls, heavy computations) triggered by rapid input changes.',
    },
    {
      type: 'tip',
      body: 'Name custom hooks starting with "use" so React can enforce the rules of hooks and linters can check for violations. A function named useToggle is recognized as a hook; a function named toggleState is not.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Composing Custom Hooks',
      code: `import { useState, useEffect, useCallback } from 'react';

// Small, focused hooks
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

// Compose hooks together in a component
function ResponsiveLayout() {
  const isOnline = useOnlineStatus();
  const { width } = useWindowSize();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');

  return (
    <div style={{
      background: prefersDark ? '#1a1a1a' : '#ffffff',
      color: prefersDark ? '#ffffff' : '#000000',
      padding: isMobile ? '8px' : '24px',
    }}>
      <p>Status: {isOnline ? 'Online' : 'Offline'}</p>
      <p>Window width: {width}px</p>
      <p>Layout: {isMobile ? 'Mobile' : 'Desktop'}</p>
      <p>Theme: {prefersDark ? 'Dark' : 'Light'}</p>
    </div>
  );
}`,
      explanation: 'Custom hooks compose naturally. Each hook encapsulates one concern: online status, window dimensions, or media queries. Components combine them freely. This composability is the key advantage of the hooks pattern over older approaches like higher-order components or render props.',
    },
    {
      type: 'warning',
      body: 'Do not call hooks conditionally inside custom hooks. The number and order of hook calls must be the same on every render. If you need conditional logic, put the condition inside the hook logic, not around the hook call.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Rules of Hooks Violations',
      code: `import { useState, useEffect } from 'react';

// BAD: hook inside a condition
function useBadHook(shouldFetch) {
  if (shouldFetch) {
    // React cannot track this hook correctly
    const [data, setData] = useState(null); // VIOLATION
    useEffect(() => { /* ... */ }, []);       // VIOLATION
  }
}

// GOOD: condition inside the hook
function useConditionalFetch(url, enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!enabled || !url) return; // Condition inside the effect

    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }, [url, enabled]);

  return { data, loading };
}

// BAD: hook inside a loop
function useBadListHook(items) {
  const results = [];
  for (const item of items) {
    results.push(useState(item)); // VIOLATION: different count each render
  }
  return results;
}

// GOOD: single state for the list
function useListState(initialItems) {
  const [items, setItems] = useState(initialItems);

  const updateItem = useCallback((index, value) => {
    setItems(prev => prev.map((item, i) => (i === index ? value : item)));
  }, []);

  return [items, setItems, updateItem];
}`,
      explanation: 'React relies on the order of hook calls being identical on every render. Hooks inside conditions, loops, or early returns break this invariant. Move the conditional logic inside the hook instead of wrapping the hook call in a condition.',
    },
  ],
  quiz: [
    {
      id: 'customhooks-q1',
      difficulty: 'basic',
      question: 'What naming convention must custom hooks follow?',
      options: [
        'They must start with "hook" (e.g., hookToggle)',
        'They must start with "use" (e.g., useToggle)',
        'They must end with "Hook" (e.g., toggleHook)',
        'There is no required naming convention',
      ],
      correctIndex: 1,
      explanation: 'Custom hooks must start with "use" followed by a capital letter (e.g., useToggle, useFetch). This convention lets React enforce the rules of hooks and enables linters to detect violations.',
    },
    {
      id: 'customhooks-q2',
      difficulty: 'intermediate',
      question: 'When two components call the same custom hook, do they share state?',
      options: [
        'Yes, custom hooks create shared global state',
        'No, each call creates independent state — only the logic is reused',
        'Only if the hook uses useContext internally',
        'Only if both components are siblings in the tree',
      ],
      correctIndex: 1,
      explanation: 'Custom hooks reuse stateful logic, not state itself. Each call to a custom hook creates its own independent useState and useEffect instances. Two components calling useToggle each have their own separate boolean value.',
    },
    {
      id: 'customhooks-q3',
      difficulty: 'intermediate',
      question: 'Why does the useDebounce hook return a delayed value instead of directly calling a callback?',
      options: [
        'Because React hooks cannot accept callback functions',
        'Because returning a value integrates naturally with React rendering: the debounced value triggers a re-render only after the delay',
        'Because callbacks would cause memory leaks',
        'Because debouncing requires server-side support',
      ],
      correctIndex: 1,
      explanation: 'A debounced value fits the React mental model: it is reactive state that updates after a delay. The component re-renders with the new debounced value, and effects or memoized computations that depend on it run at the right time. This is more composable than a callback-based approach.',
    },
    {
      id: 'customhooks-q4',
      difficulty: 'advanced',
      question: 'Why is storing the latest callback in a ref (callbackRef.current = callback) a common pattern in custom hooks?',
      options: [
        'It makes the callback faster to execute',
        'It allows effects and event listeners to always call the latest version of the callback without re-subscribing',
        'React requires all callbacks to be stored in refs',
        'It prevents the callback from being garbage collected',
      ],
      correctIndex: 1,
      explanation: 'The "latest ref" pattern stores the current callback in a ref that is updated every render. Long-lived subscriptions (event listeners, intervals, WebSocket handlers) read from the ref to always get the latest callback, avoiding stale closures without needing to tear down and recreate the subscription.',
    },
  ],
};

export default topic;
