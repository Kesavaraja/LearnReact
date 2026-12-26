const topic = {
  id: 'usesyncexternalstore',
  title: 'useSyncExternalStore',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'advanced',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: '<strong>useSyncExternalStore</strong> is a React 18+ hook for subscribing to external (non-React) data sources—such as browser APIs (<code>navigator.onLine</code>, <code>matchMedia</code>, <code>localStorage</code>) or third-party state stores (Redux, Zustand)—safely in concurrent rendering without <strong>tearing</strong>.',
    },
    {
      type: 'text',
      body: '<strong>What is Tearing?</strong> In concurrent rendering, React can pause a render to handle high-priority work. If an external store mutates while React is paused, components rendered before the pause could read the old value while components rendered after read the new value—showing inconsistent UI ("tearing"). <code>useSyncExternalStore</code> forces synchronous, consistent reads across the whole tree.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Subscribing to a Browser API (Online Status)',
      code: `import { useSyncExternalStore } from 'react';

function subscribe(callback) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

// Optional 3rd argument for SSR (used during server rendering & hydration)
function getServerSnapshot() {
  return true;
}

export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}`,
      explanation: 'useSyncExternalStore takes three arguments: subscribe (registers a listener and returns an unsubscribe function), getSnapshot (returns the current immutable value), and an optional getServerSnapshot for SSR hydration.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Building a Minimal External Store',
      code: `// externalStore.js
let todos = [{ id: 1, text: 'Learn Fiber' }];
let listeners = new Set();

export const todoStore = {
  addTodo(text) {
    todos = [...todos, { id: Date.now(), text }];
    listeners.forEach((listener) => listener());
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return todos; // Must return an immutable/cached reference!
  },
};

// Component
import { useSyncExternalStore } from 'react';

function TodoList() {
  const items = useSyncExternalStore(todoStore.subscribe, todoStore.getSnapshot);
  return (
    <ul>
      {items.map((item) => <li key={item.id}>{item.text}</li>)}
    </ul>
  );
}`,
      explanation: 'getSnapshot must return a cached/immutable reference when the store has not changed. Returning a newly created object or array on every call will cause an infinite re-render loop.',
    },
    {
      type: 'warning',
      body: 'Do not define the subscribe function inline inside your component without memoizing it, or React will unsubscribe and re-subscribe on every render. Define it at module scope or wrap it in useCallback.',
    },
  ],
  quiz: [
    {
      id: 'usesyncexternalstore-q1',
      difficulty: 'advanced',
      question: 'What problem does useSyncExternalStore solve in concurrent React?',
      options: [
        'Memory leaks in setInterval',
        'Visual tearing when an external store mutates during an interrupted concurrent render',
        'Slow bundle sizes in Vite',
        'Automatic form validation',
      ],
      correctIndex: 1,
      explanation: 'Tearing occurs when different parts of the UI read different versions of an external store during a paused concurrent render. useSyncExternalStore guarantees consistent snapshots.',
    },
    {
      id: 'usesyncexternalstore-q2',
      difficulty: 'intermediate',
      question: 'What must getSnapshot return if the external store data has NOT changed?',
      options: [
        'A shallow copy of the state',
        'null or undefined',
        'The exact same reference (compared with Object.is)',
        'A Promise resolving to the state',
      ],
      correctIndex: 2,
      explanation: 'React compares snapshots with Object.is. If getSnapshot returns a new object/array on every call, React thinks the store changed and triggers an infinite loop.',
    },
    {
      id: 'usesyncexternalstore-q3',
      difficulty: 'intermediate',
      question: 'What is the purpose of the third argument (getServerSnapshot)?',
      options: [
        'To fetch data from a REST API on mount',
        'To provide a consistent initial snapshot during SSR and hydration',
        'To debounce state updates',
        'To persist state to localStorage',
      ],
      correctIndex: 1,
      explanation: 'Browser APIs like navigator.onLine or window.innerWidth do not exist on the server. getServerSnapshot supplies a safe value for server rendering and initial hydration.',
    },
    {
      id: 'usesyncexternalstore-q4',
      difficulty: 'intermediate',
      question: 'What should the subscribe function return?',
      options: [
        'The current state snapshot',
        'A boolean indicating subscription success',
        'An unsubscribe cleanup function',
        'A Promise',
      ],
      correctIndex: 2,
      explanation: 'Just like useEffect, subscribe returns a cleanup function that React calls to remove the listener when the component unmounts or subscribe changes.',
    },
  ],
};

export default topic;
