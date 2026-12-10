const topic = {
  id: 'usecontext',
  title: 'useContext',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'useContext lets you subscribe to React context from a function component. Context provides a way to pass data through the component tree without manually threading props at every level. It is ideal for global values like themes, authentication state, and locale preferences.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating and Using Context',
      code: `import { createContext, useContext, useState } from 'react';

// 1. Create the context with a default value
const ThemeContext = createContext('light');

// 2. Create a provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consume the context in any descendant
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme === 'dark' ? '#333' : '#fff',
        color: theme === 'dark' ? '#fff' : '#333',
        padding: '8px 16px',
        border: '1px solid #ccc',
      }}
    >
      Current theme: {theme}
    </button>
  );
}

// 4. Wrap the tree with the provider
function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>My App</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}`,
      explanation: 'createContext defines a context object. The Provider makes a value available to all descendants. useContext reads the nearest Provider value above the calling component in the tree. The default value is only used when no Provider exists above.',
    },
    {
      type: 'warning',
      body: 'The default value passed to createContext is only used when a component calls useContext without a matching Provider above it in the tree. It is not the initial value of the Provider.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Authentication Context Pattern',
      code: `import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback(async (email, password) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const userData = await response.json();
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for cleaner consumption
function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

function UserGreeting() {
  const { user, logout } = useAuth();

  if (!user) return <p>Please log in</p>;

  return (
    <div>
      <p>Welcome, {user.name}!</p>
      <button onClick={logout}>Log out</button>
    </div>
  );
}`,
      explanation: 'Wrapping useContext in a custom hook (useAuth) provides better error messages when the Provider is missing, and gives you a clean API for consumers. This is a widely used pattern in production applications.',
    },
    {
      type: 'tip',
      body: 'Always create a custom hook wrapper around useContext. It provides a better developer experience with clear error messages when the Provider is missing, and it hides the context implementation detail from consumers.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Nested Contexts',
      code: `import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');
const LanguageContext = createContext('en');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <LanguageContext.Provider value="fr">
        <Toolbar />
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  const language = useContext(LanguageContext);

  return (
    <div>
      <p>Theme: {theme}</p>
      <p>Language: {language}</p>
    </div>
  );
}

// Overriding context for a subtree
function OverrideExample() {
  return (
    <ThemeContext.Provider value="dark">
      <Panel /> {/* Uses "dark" */}
      <ThemeContext.Provider value="light">
        <Panel /> {/* Uses "light" — closest Provider wins */}
      </ThemeContext.Provider>
    </ThemeContext.Provider>
  );
}

function Panel() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>Current: {theme}</div>;
}`,
      explanation: 'Multiple contexts can be nested. Each useContext call reads from the nearest matching Provider. You can override context values for a subtree by nesting another Provider of the same context.',
    },
    {
      type: 'text',
      body: 'Context causes all consumers to re-render when the Provider value changes. This can become a performance issue if the context value changes frequently or the consuming tree is large.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Performance: Splitting Context',
      code: `import { createContext, useContext, useState, useMemo } from 'react';

// BAD: One big context — all consumers re-render on any change
const AppContext = createContext();

function BadProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  // Every consumer re-renders when user OR theme changes
  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

// GOOD: Split into separate contexts
const UserContext = createContext(null);
const ThemeContext = createContext('light');

function GoodProviders({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');

  // Memoize to prevent unnecessary re-renders
  const userValue = useMemo(() => ({ user, setUser }), [user]);
  const themeValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <UserContext.Provider value={userValue}>
      <ThemeContext.Provider value={themeValue}>
        {children}
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

// Now ThemedButton only re-renders when theme changes
function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <button onClick={() => setTheme('dark')}>{theme}</button>;
}`,
      explanation: 'When a Provider value changes, every consumer re-renders. By splitting context into separate concerns, components only subscribe to the data they need. Memoizing the value object prevents re-renders caused by a new object reference on every Provider render.',
    },
    {
      type: 'warning',
      body: 'Passing an object literal as the Provider value ({ theme, toggle }) creates a new reference on every render, causing all consumers to re-render. Wrap it in useMemo or move the value to state.',
    },
  ],
  quiz: [
    {
      id: 'usecontext-q1',
      difficulty: 'basic',
      question: 'When is the default value passed to createContext used?',
      options: [
        'As the initial value every time the Provider renders',
        'When a component calls useContext without a matching Provider above it',
        'When the Provider value is set to undefined',
        'On the first render of any consumer component',
      ],
      correctIndex: 1,
      explanation: 'The default value is a fallback used only when there is no Provider for that context anywhere above the consuming component in the tree. It is not the initial Provider value.',
    },
    {
      id: 'usecontext-q2',
      difficulty: 'intermediate',
      question: 'Why is it recommended to wrap useContext in a custom hook?',
      options: [
        'It is required by React for context to work',
        'It provides better error messages when the Provider is missing and simplifies the consumer API',
        'It automatically memoizes the context value',
        'It prevents the context from being re-created on each render',
      ],
      correctIndex: 1,
      explanation: 'A custom hook like useAuth() can throw a descriptive error if the context is null (no Provider found), making bugs easier to diagnose. It also hides the raw context import, giving consumers a cleaner API.',
    },
    {
      id: 'usecontext-q3',
      difficulty: 'intermediate',
      question: 'What happens when a Provider value changes?',
      options: [
        'Only the direct children of the Provider re-render',
        'All components that call useContext for that context re-render',
        'Nothing happens until the consumer calls a setter',
        'React batches the update and may skip the re-render',
      ],
      correctIndex: 1,
      explanation: 'When a Provider value changes, React triggers a re-render for every component in the tree that subscribes to that context via useContext, regardless of React.memo or shouldComponentUpdate.',
    },
    {
      id: 'usecontext-q4',
      difficulty: 'advanced',
      question: 'How do you prevent unnecessary re-renders when the Provider component re-renders but the context value has not changed?',
      options: [
        'Use React.memo on all consumer components',
        'Wrap the value object in useMemo so the reference stays stable',
        'Use useCallback on the Provider component itself',
        'Add a shouldComponentUpdate to the Provider',
      ],
      correctIndex: 1,
      explanation: 'If the Provider passes value={{ theme, toggle }}, a new object is created on every render, causing all consumers to re-render even when theme and toggle have not changed. Wrapping with useMemo ensures the same reference is returned when dependencies are unchanged.',
    },
  ],
};

export default topic;
