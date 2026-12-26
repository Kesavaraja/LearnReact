const topic = {
  id: 'fiber-and-batching',
  title: 'React Fiber, Batching & Events',
  section: 'internals',
  sectionTitle: 'React Internals & Architecture',
  difficulty: 'advanced',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: '<strong>React Fiber</strong> (introduced in React 16) is React\'s reconciliation engine. Before Fiber, reconciliation was a synchronous, recursive stack walk that could not be interrupted—blocking the main thread on large trees and dropping frames. Fiber turns each React element into a <strong>linked-list node (a "fiber")</strong> with <code>child</code>, <code>sibling</code>, and <code>return</code> pointers so work can be paused, resumed, prioritized, or aborted.',
    },
    {
      type: 'text',
      body: '<strong>Two Phases of Rendering:</strong>\n1. <strong>Render Phase (Pure & Interruptible):</strong> React calls your component functions, diffs the <code>workInProgress</code> Fiber tree against the <code>current</code> tree, and collects side-effect flags. No DOM mutations happen here—this is why render functions must be pure!\n2. <strong>Commit Phase (Synchronous & Uninterruptible):</strong> React applies all DOM mutations in one pass, updates refs, and runs <code>useLayoutEffect</code> (before paint) followed by <code>useEffect</code> (after paint).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Automatic Batching (React 18+) & flushSync',
      code: `import { useState } from 'react';
import { flushSync } from 'react-dom';

function BatchingDemo() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  // In React 18+, ALL updates inside timeouts, promises, and native events
  // are automatically batched into a SINGLE re-render!
  function handleAsyncClick() {
    fetch('/api/ping').then(() => {
      setCount((c) => c + 1);
      setFlag((f) => !f);
      // Only 1 re-render occurs here!
    });
  }

  // Opt out of batching when you MUST read updated DOM immediately:
  function handleImmediate() {
    flushSync(() => {
      setCount((c) => c + 1);
    }); // DOM is updated synchronously right here
    flushSync(() => {
      setFlag((f) => !f);
    }); // Second DOM update
  }

  return <button onClick={handleAsyncClick}>{count}</button>;
}`,
      explanation: 'Before React 18, only updates inside React event handlers were batched; updates inside setTimeout or fetch().then() triggered separate re-renders. React 18+ batches everywhere by default.',
    },
    {
      type: 'text',
      body: '<strong>Synthetic Events & Event Delegation:</strong> React wraps native browser events in a cross-browser <code>SyntheticEvent</code> and attaches a single delegated listener at the root container (<code>#root</code> in React 17+, instead of <code>document</code> in React 16) rather than on every DOM node. Note: React 17+ also removed <em>event pooling</em>, so you can safely access event properties asynchronously.',
    },
    {
      type: 'warning',
      body: 'StrictMode in Development: React intentionally double-invokes component bodies, state updaters, and useEffect mount/cleanup cycles in development to surface impure renders and missing effect cleanups. This never happens in production builds.',
    },
  ],
  quiz: [
    {
      id: 'fiber-q1',
      difficulty: 'advanced',
      question: 'Which phase of React Fiber is interruptible and must remain pure?',
      options: [
        'Commit phase',
        'Render phase',
        'Browser paint phase',
        'Layout phase',
      ],
      correctIndex: 1,
      explanation: 'The Render phase builds the workInProgress Fiber tree and can be paused, restarted, or aborted by concurrent features. The Commit phase is always synchronous.',
    },
    {
      id: 'fiber-q2',
      difficulty: 'intermediate',
      question: 'In React 18+, how many re-renders occur when two setState calls run inside a setTimeout callback?',
      options: [
        'Two separate re-renders',
        'One batched re-render',
        'Zero re-renders',
        'It throws a warning',
      ],
      correctIndex: 1,
      explanation: 'React 18 introduced Automatic Batching, which groups state updates inside timeouts, promises, and native event listeners into a single re-render.',
    },
    {
      id: 'fiber-q3',
      difficulty: 'intermediate',
      question: 'Where does React 17+ attach delegated event listeners?',
      options: [
        'On every individual DOM element',
        'On window',
        'On the root DOM container where createRoot() is mounted',
        'On document.body only',
      ],
      correctIndex: 2,
      explanation: 'React 17 moved event delegation from document to the root container, making it safer to embed multiple React roots or micro-frontends on one page.',
    },
    {
      id: 'fiber-q4',
      difficulty: 'intermediate',
      question: 'Why does React StrictMode run useEffect twice on mount in development?',
      options: [
        'To simulate slow network requests',
        'To verify that your effect has a proper cleanup function and is resilient to remounting',
        'Because Vite HMR runs every effect twice',
        'To double-fetch API data in production too',
      ],
      correctIndex: 1,
      explanation: 'StrictMode mounts, unmounts (runs cleanup), and remounts components in dev so bugs from missing cleanups (e.g., leaked timers or subscriptions) appear immediately.',
    },
  ],
};

export default topic;
