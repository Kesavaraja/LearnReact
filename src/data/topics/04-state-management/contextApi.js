const topic = {
  id: 'context-api',
  title: 'React Context API',
  section: 'state-management',
  sectionTitle: 'State Management',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'The React Context API provides a way to pass data through the component tree without manually passing props at every level (known as "prop drilling"). Context is designed for data that can be considered "global" for a tree of React components, such as the current authenticated user, theme, or preferred language. Context consists of three parts: createContext to create the context, a Provider to supply the value, and useContext (or Consumer) to read the value.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating and Providing Context',
      code: `import { createContext, useContext, useState } from 'react';

// 1. Create context with optional default value
const ThemeContext = createContext('light');

// 2. Create a provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Pass value to all descendants
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create a custom hook for cleaner consumption
function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export { ThemeProvider, useTheme };`,
      explanation:
        'createContext creates a context object. The Provider component wraps the part of the tree that needs access. A custom hook (useTheme) encapsulates useContext and adds an error check to ensure consumers are within the provider.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Consuming Context in Components',
      code: `import { ThemeProvider, useTheme } from './ThemeContext';

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={\`header \${theme}\`}>
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </header>
  );
}

function Card({ title, children }) {
  const { theme } = useTheme();

  return (
    <div className={\`card card-\${theme}\`}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// Wrap the app with the provider
function App() {
  return (
    <ThemeProvider>
      <Header />
      <main>
        <Card title="Welcome">
          <p>This card respects the theme context.</p>
        </Card>
      </main>
    </ThemeProvider>
  );
}`,
      explanation:
        'Any component inside ThemeProvider can call useTheme() to read the current theme and toggle function. No prop drilling needed — Header and Card both access the theme directly regardless of how deeply nested they are.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Full Auth Context Example',
      code: `import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

export { AuthProvider, useAuth };`,
      explanation:
        'This is a common real-world pattern. The AuthProvider manages login/logout state and exposes it via context. Any component can call useAuth() to check if the user is logged in, trigger login/logout, or show loading state.',
    },
    {
      type: 'warning',
      body: 'Context causes ALL consumers to re-render whenever the provider value changes. If you pass an object like value={{ theme, user, settings }}, every consumer re-renders when ANY of those values change — even if a component only uses theme. This is the biggest performance pitfall of Context.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Splitting Contexts for Performance',
      code: `// BAD: One giant context — all consumers re-render on any change
const AppContext = createContext();

function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);
  const [locale, setLocale] = useState('en');

  // Every consumer re-renders when ANY value changes
  return (
    <AppContext.Provider value={{ theme, setTheme, user, setUser, locale, setLocale }}>
      {children}
    </AppContext.Provider>
  );
}

// GOOD: Split into separate contexts
const ThemeContext = createContext();
const UserContext = createContext();
const LocaleContext = createContext();

function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

// Now a component using only useTheme() won't re-render
// when user or locale changes`,
      explanation:
        'Split unrelated state into separate contexts. A component consuming ThemeContext will only re-render when the theme changes, not when user or locale changes. This is the primary strategy for avoiding unnecessary re-renders with Context.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Separating State and Dispatch Contexts',
      code: `import { createContext, useContext, useReducer } from 'react';

const CountStateContext = createContext();
const CountDispatchContext = createContext();

function countReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error(\`Unknown action: \${action.type}\`);
  }
}

function CountProvider({ children }) {
  const [state, dispatch] = useReducer(countReducer, { count: 0 });

  return (
    <CountStateContext.Provider value={state}>
      <CountDispatchContext.Provider value={dispatch}>
        {children}
      </CountDispatchContext.Provider>
    </CountStateContext.Provider>
  );
}

// Components that only dispatch actions won't re-render on state changes
function useCountState() {
  return useContext(CountStateContext);
}

function useCountDispatch() {
  return useContext(CountDispatchContext);
}`,
      explanation:
        'By separating state and dispatch into two contexts, components that only dispatch actions (like a button) do not re-render when the state changes. Only components that read the state will re-render. The dispatch function is stable across renders.',
    },
    {
      type: 'tip',
      body: 'Context is best for low-frequency updates (theme, locale, auth). For high-frequency updates (form inputs, animations, real-time data), consider using a dedicated state management library like Zustand or Redux Toolkit, which offer fine-grained subscriptions and avoid the "all consumers re-render" problem.',
    },
  ],
  quiz: [
    {
      id: 'ctx-q1',
      difficulty: 'basic',
      question: 'What problem does the React Context API solve?',
      options: [
        'It replaces Redux for all state management needs',
        'It eliminates prop drilling by allowing data to be passed through the component tree without explicit props at every level',
        'It provides server-side data fetching capabilities',
        'It enables components to share CSS styles',
      ],
      correctIndex: 1,
      explanation:
        'Context solves prop drilling — the problem of passing data through many levels of components that do not need the data themselves. It provides a way to share values like themes, auth state, or locale across the tree.',
    },
    {
      id: 'ctx-q2',
      difficulty: 'intermediate',
      question:
        'What is the main performance pitfall of React Context?',
      options: [
        'Context values are not memoized and are recreated on every render',
        'All consumers re-render whenever the provider value changes, even if they only use a subset of the value',
        'Context can only hold primitive values, not objects',
        'Each context consumer adds 50ms of rendering overhead',
      ],
      correctIndex: 1,
      explanation:
        'When a Context provider\'s value changes, every component that calls useContext for that context will re-render. If you put unrelated data in one context, components will re-render even when the data they use has not changed.',
    },
    {
      id: 'ctx-q3',
      difficulty: 'intermediate',
      question:
        'What is the recommended strategy to mitigate Context re-rendering issues?',
      options: [
        'Use React.memo on every consumer component',
        'Split unrelated state into separate, focused contexts',
        'Always use useReducer instead of useState with Context',
        'Wrap the provider value in useMemo',
      ],
      correctIndex: 1,
      explanation:
        'Splitting contexts ensures that consumers only subscribe to the data they need. A component using ThemeContext will not re-render when UserContext changes. While useMemo on the value object can help prevent reference changes, splitting is the primary strategy.',
    },
    {
      id: 'ctx-q4',
      difficulty: 'advanced',
      question:
        'Why is it beneficial to separate state and dispatch into two different contexts?',
      options: [
        'React requires state and dispatch to be in separate contexts',
        'It allows TypeScript to infer types more accurately',
        'Components that only dispatch actions will not re-render when state changes, since dispatch is a stable reference',
        'It reduces the bundle size by splitting the context code',
      ],
      correctIndex: 2,
      explanation:
        'The dispatch function returned by useReducer is stable across renders. By putting it in a separate context, components like buttons that only call dispatch will not re-render when the count state changes. Only components consuming the state context will re-render.',
    },
  ],
};

export default topic;
