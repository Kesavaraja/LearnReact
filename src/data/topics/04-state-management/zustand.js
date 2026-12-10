const topic = {
  id: 'zustand',
  title: 'Zustand',
  section: 'state-management',
  sectionTitle: 'State Management',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'Zustand is a small, fast, and scalable state management library for React. It uses a simplified flux-like approach with a hook-based API. Unlike Redux, Zustand requires no providers, reducers, or action types. Unlike Context, it only re-renders components when the specific state they subscribe to changes. Its API surface is minimal — you create a store with the create function and consume it with the returned hook.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating a Basic Zustand Store',
      code: `import { create } from 'zustand';

// create returns a custom hook
const useCounterStore = create((set, get) => ({
  // State
  count: 0,
  history: [],

  // Actions (defined alongside state)
  increment: () =>
    set((state) => ({
      count: state.count + 1,
      history: [...state.history, \`+1 = \${state.count + 1}\`],
    })),

  decrement: () =>
    set((state) => ({
      count: state.count - 1,
      history: [...state.history, \`-1 = \${state.count - 1}\`],
    })),

  incrementBy: (amount) =>
    set((state) => ({
      count: state.count + amount,
    })),

  reset: () => set({ count: 0, history: [] }),

  // Computed value using get()
  getDoubled: () => get().count * 2,
}));

export default useCounterStore;`,
      explanation:
        'The create function takes a callback that receives set (to update state) and get (to read current state). State and actions are defined together in one object. set performs a shallow merge by default — you only need to return the changed fields.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using the Store in Components',
      code: `import useCounterStore from './counterStore';

// Select only what you need — component re-renders ONLY when count changes
function CountDisplay() {
  const count = useCounterStore((state) => state.count);
  return <h2>Count: {count}</h2>;
}

// This component only re-renders when history changes
function History() {
  const history = useCounterStore((state) => state.history);
  return (
    <ul>
      {history.map((entry, i) => (
        <li key={i}>{entry}</li>
      ))}
    </ul>
  );
}

// Select multiple values — re-renders when either changes
function Controls() {
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div>
      <button onClick={decrement}>-1</button>
      <button onClick={increment}>+1</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// No Provider needed — just use the components
function App() {
  return (
    <div>
      <CountDisplay />
      <Controls />
      <History />
    </div>
  );
}`,
      explanation:
        'Pass a selector function to the hook to subscribe to specific state slices. Zustand uses strict equality (===) by default to determine if a component should re-render. Components that select different slices are isolated from each other\'s updates.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Async Actions',
      code: `import { create } from 'zustand';

const useUserStore = create((set) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch('/api/users');
      if (!res.ok) throw new Error('Failed to fetch');
      const users = await res.json();
      set({ users, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  addUser: async (userData) => {
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const newUser = await res.json();
      set((state) => ({ users: [...state.users, newUser] }));
    } catch (err) {
      set({ error: err.message });
    }
  },
}));

// Usage in a component:
// const { users, loading, fetchUsers } = useUserStore();
// useEffect(() => { fetchUsers(); }, [fetchUsers]);`,
      explanation:
        'Async actions are just async functions that call set when data arrives. No thunks, no middleware, no action types. You can call set multiple times within an action to update loading and data states.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Middleware: persist and devtools',
      code: `import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

const useSettingsStore = create(
  devtools(
    persist(
      (set) => ({
        theme: 'light',
        fontSize: 16,
        language: 'en',

        setTheme: (theme) => set({ theme }, false, 'setTheme'),
        setFontSize: (fontSize) => set({ fontSize }, false, 'setFontSize'),
        setLanguage: (language) => set({ language }, false, 'setLanguage'),
      }),
      {
        name: 'settings-storage', // localStorage key
        partialize: (state) => ({
          // Only persist these fields (not functions)
          theme: state.theme,
          fontSize: state.fontSize,
          language: state.language,
        }),
      }
    ),
    { name: 'SettingsStore' } // DevTools label
  )
);`,
      explanation:
        'Zustand middleware wraps the store creator. persist automatically saves and restores state from localStorage. devtools connects to Redux DevTools for debugging. The third argument to set is an action name for DevTools. partialize controls which state fields are persisted.',
    },
    {
      type: 'text',
      body: 'Zustand vs Redux: Zustand is simpler (no boilerplate, no providers, no action types), has a smaller bundle size (~1KB), and provides fine-grained subscriptions out of the box. Redux (via RTK) offers more structure, middleware ecosystem, RTK Query for data fetching, and better tooling for very large applications. Zustand vs Context: Context re-renders all consumers on any change; Zustand only re-renders when the selected state changes. Context needs no extra library; Zustand adds a small dependency.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Selecting Multiple Values with shallow',
      code: `import { useShallow } from 'zustand/react/shallow';
import useStore from './store';

// Without shallow: creates new object reference every render,
// causing unnecessary re-renders
// const { name, email } = useStore((s) => ({ name: s.name, email: s.email }));

// With shallow: compares each property individually
function UserInfo() {
  const { name, email } = useStore(
    useShallow((state) => ({ name: state.name, email: state.email }))
  );

  return (
    <div>
      <p>{name}</p>
      <p>{email}</p>
    </div>
  );
}`,
      explanation:
        'When selecting multiple values as an object, the default strict equality check always sees a new object reference. useShallow performs a shallow comparison of the object properties, preventing re-renders when the individual values have not changed.',
    },
    {
      type: 'tip',
      body: 'Zustand stores can be used outside of React components too. Call useCounterStore.getState() to read state and useCounterStore.setState({}) to update state from utility functions, middleware, or event handlers that are not inside React components.',
    },
  ],
  quiz: [
    {
      id: 'zustand-q1',
      difficulty: 'basic',
      question: 'What is a key advantage of Zustand over React Context for state management?',
      options: [
        'Zustand is built into React and requires no installation',
        'Zustand only re-renders components when their selected state slice changes, unlike Context which re-renders all consumers',
        'Zustand supports server-side rendering while Context does not',
        'Zustand automatically persists all state to a database',
      ],
      correctIndex: 1,
      explanation:
        'Zustand provides fine-grained subscriptions via selector functions. A component subscribing to state.count will not re-render when state.name changes. Context re-renders all consumers whenever any part of the context value changes.',
    },
    {
      id: 'zustand-q2',
      difficulty: 'intermediate',
      question: 'How does Zustand\'s set function update state by default?',
      options: [
        'It deep merges the new state with the existing state',
        'It replaces the entire state object with the new value',
        'It performs a shallow merge — only the provided fields are updated',
        'It queues the update and applies it asynchronously',
      ],
      correctIndex: 2,
      explanation:
        'By default, set performs a shallow merge. If your state is { count: 0, name: "John" } and you call set({ count: 1 }), the result is { count: 1, name: "John" }. To replace the entire state, pass true as the second argument: set(newState, true).',
    },
    {
      id: 'zustand-q3',
      difficulty: 'intermediate',
      question:
        'Why might selecting multiple values as an object (e.g., useStore(s => ({ a: s.a, b: s.b }))) cause unnecessary re-renders?',
      options: [
        'Object selectors are not supported in Zustand',
        'The selector creates a new object reference every time, failing strict equality comparison',
        'Multiple values cannot be selected in a single hook call',
        'Object selectors bypass Zustand\'s subscription system',
      ],
      correctIndex: 1,
      explanation:
        'Zustand uses strict equality (===) by default. A selector returning a new object literal creates a different reference each time, so the comparison always fails. Use useShallow from zustand/react/shallow to compare individual properties instead.',
    },
    {
      id: 'zustand-q4',
      difficulty: 'advanced',
      question:
        'How can you access and update a Zustand store outside of a React component?',
      options: [
        'It is not possible — Zustand stores only work inside React components',
        'Use useStore.getState() to read and useStore.setState() to update state outside of components',
        'Import the set function directly from the store file',
        'Wrap the non-React code in a Provider component',
      ],
      correctIndex: 1,
      explanation:
        'Every Zustand store hook has getState() and setState() methods available on it. These can be called from event handlers, utility functions, or any JavaScript code outside React components. You can also subscribe to changes with useStore.subscribe().',
    },
  ],
};

export default topic;
