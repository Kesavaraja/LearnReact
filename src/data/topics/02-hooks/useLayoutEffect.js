const topic = {
  id: 'uselayouteffect',
  title: 'useLayoutEffect & Timing Hooks',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: '<strong>useLayoutEffect</strong> has the exact same signature as <code>useEffect</code>, but it fires <strong>synchronously after all DOM mutations and before the browser paints</strong>. Use it when you need to read layout measurements (like element height, width, or scroll position) and synchronously re-render or adjust styles before the user sees a visual flicker.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Execution Timeline: useEffect vs useLayoutEffect',
      code: `// 1. React renders component (calculates virtual DOM)
// 2. React commits changes to the real DOM
// 3. --> useLayoutEffect runs SYNCHRONOUSLY (blocks browser paint)
// 4. Browser paints the screen
// 5. --> useEffect runs ASYNCHRONOUSLY (after paint)

import { useState, useRef, useLayoutEffect } from 'react';

function Tooltip({ targetRect, children }) {
  const tooltipRef = useRef(null);
  const [tooltipHeight, setTooltipHeight] = useState(0);

  // Runs before paint so the user never sees the tooltip jump!
  useLayoutEffect(() => {
    const { height } = tooltipRef.current.getBoundingClientRect();
    setTooltipHeight(height);
  }, []);

  let top = targetRect.top - tooltipHeight - 8;
  if (top < 0) {
    top = targetRect.bottom + 8;
  }

  return (
    <div
      ref={tooltipRef}
      style={{ position: 'fixed', top, left: targetRect.left }}
    >
      {children}
    </div>
  );
}`,
      explanation: 'If you used useEffect here, the browser would first paint the tooltip at top = targetRect.top - 8 (with tooltipHeight = 0), and then immediately jump to the real position on the next frame—causing a visible flicker. useLayoutEffect prevents that flicker.',
    },
    {
      type: 'warning',
      body: 'Because useLayoutEffect blocks the browser from painting until it finishes, heavy computation inside it will hurt responsiveness. Prefer useEffect by default, and reach for useLayoutEffect only for DOM measurements or synchronous visual adjustments.',
    },
    {
      type: 'text',
      body: '<strong>SSR Note:</strong> <code>useLayoutEffect</code> does not run on the server during SSR (there is no DOM to measure). React logs a warning if you use it in an SSR component that renders on the server. If needed, guard with a client-side check or use <code>useEffect</code>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Other Timing Hooks: useInsertionEffect & useDebugValue',
      code: `import { useInsertionEffect, useDebugValue, useState } from 'react';

// 1. useInsertionEffect: fires BEFORE DOM mutations (for CSS-in-JS libraries)
// Allows injecting <style> tags before useLayoutEffect reads layout.
function useCSS(rule) {
  useInsertionEffect(() => {
    const style = document.createElement('style');
    style.textContent = rule;
    document.head.appendChild(style);
    return () => style.remove();
  }, [rule]);
}

// 2. useDebugValue: displays a label for custom hooks in React DevTools
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useDebugValue(isOnline ? 'Online' : 'Offline');
  return isOnline;
}`,
      explanation: 'useInsertionEffect is exclusively for CSS-in-JS library authors so styles are injected before layout calculations. useDebugValue helps inspect custom hooks inside React DevTools.',
    },
    {
      type: 'tip',
      body: 'Interview Tip: When asked "What is the difference between useEffect and useLayoutEffect?", always mention the browser paint step: useLayoutEffect runs synchronously before paint (good for DOM measurements to avoid flicker), whereas useEffect runs asynchronously after paint.',
    },
  ],
  quiz: [
    {
      id: 'uselayouteffect-q1',
      difficulty: 'intermediate',
      question: 'When does useLayoutEffect execute relative to browser painting?',
      options: [
        'Before React updates the DOM',
        'Synchronously after DOM mutations, before the browser paints',
        'Asynchronously after the browser has painted the screen',
        'Only when the component unmounts',
      ],
      correctIndex: 1,
      explanation: 'useLayoutEffect fires synchronously right after React commits changes to the DOM and before the browser paints the frame to the screen.',
    },
    {
      id: 'uselayouteffect-q2',
      difficulty: 'intermediate',
      question: 'Which scenario is the best use case for useLayoutEffect?',
      options: [
        'Fetching user profile data from a REST API',
        'Measuring a DOM element size to position a tooltip without visual flicker',
        'Setting up a WebSocket connection',
        'Logging analytics page views',
      ],
      correctIndex: 1,
      explanation: 'Measuring DOM layout and adjusting position/styles before the user sees the initial frame prevents layout flicker, which is the primary use case for useLayoutEffect.',
    },
    {
      id: 'uselayouteffect-q3',
      difficulty: 'advanced',
      question: 'What is the main downside of overusing useLayoutEffect?',
      options: [
        'It causes infinite re-render loops automatically',
        'It blocks browser painting until the callback finishes, hurting performance',
        'It does not support cleanup functions',
        'It cannot access refs',
      ],
      correctIndex: 1,
      explanation: 'Because useLayoutEffect runs synchronously before paint, slow code inside it delays visual updates and makes the UI feel sluggish.',
    },
    {
      id: 'uselayouteffect-q4',
      difficulty: 'advanced',
      question: 'Who is useInsertionEffect primarily intended for?',
      options: [
        'Data fetching libraries like TanStack Query',
        'CSS-in-JS library authors injecting dynamic styles before layout reads',
        'Form validation libraries',
        'Animation libraries measuring element bounding boxes',
      ],
      correctIndex: 1,
      explanation: 'useInsertionEffect runs before DOM mutations so CSS-in-JS libraries can inject <style> tags before useLayoutEffect reads layout measurements.',
    },
  ],
};

export default topic;
