const topic = {
  id: 'profiling-virtualization',
  title: 'Profiling, Virtualization & Web Vitals',
  section: 'system-design',
  sectionTitle: 'Performance Profiling & System Design',
  difficulty: 'advanced',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Senior React interviews go beyond <code>React.memo</code> and ask how you <strong>diagnose</strong> slow renders and <strong>scale</strong> huge UIs. Key pillars: <strong>React DevTools Profiler</strong>, <strong>List Virtualization</strong>, and <strong>Core Web Vitals (LCP, INP, CLS)</strong>.',
    },
    {
      type: 'text',
      body: '<strong>1. React DevTools Profiler Workflow:</strong>\n• Record an interaction and inspect the <strong>Flamegraph</strong> (wide bars = slow renders; gray = did not render).\n• Enable <em>"Record why each component rendered while profiling"</em> to spot unstable inline object/function props or unnecessary Context updates.\n• <strong>Rule of thumb:</strong> Fix state colocation (move state down) and component composition (<code>children</code> prop) <em>before</em> sprinkling <code>useMemo</code> everywhere.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'List Virtualization with @tanstack/react-virtual',
      code: `import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualizedList({ items }) {
  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: items.length, // e.g., 50,000 rows!
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48, // estimated row height in px
    overscan: 5, // render 5 extra rows above/below viewport
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: \`\${rowVirtualizer.getTotalSize()}px\`, position: 'relative' }}>
        {rowVirtualizer.getVirtualItems().map((virtualRow) => (
          <div
            key={virtualRow.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: \`\${virtualRow.size}px\`,
              transform: \`translateY(\${virtualRow.start}px)\`,
            }}
          >
            {items[virtualRow.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}`,
      explanation: 'Instead of mounting 50,000 DOM nodes (which freezes layout and memory), virtualization mounts only the ~10-15 rows visible in the viewport plus a small overscan buffer.',
    },
    {
      type: 'text',
      body: '<strong>Core Web Vitals in React Apps:</strong>\n• <strong>LCP (Largest Contentful Paint &le; 2.5s):</strong> Optimize hero images, avoid client-side request waterfalls, use SSR/SSG and code splitting.\n• <strong>INP (Interaction to Next Paint &le; 200ms):</strong> Replaced FID. Keep main thread free during clicks/typing—use <code>useTransition</code>, <code>useDeferredValue</code>, debounce, and virtualization.\n• <strong>CLS (Cumulative Layout Shift &le; 0.1):</strong> Reserve space for images (<code>width</code>/<code>height</code> or <code>aspect-ratio</code>) and skeleton loaders.',
    },
  ],
  quiz: [
    {
      id: 'prof-q1',
      difficulty: 'intermediate',
      question: 'You need to render a table with 20,000 rows in React. Which technique gives the biggest performance win?',
      options: [
        'Wrapping each row in React.memo only',
        'List virtualization (windowing) so only visible rows exist in the DOM',
        'Moving rows into Redux',
        'Using useId for row keys',
      ],
      correctIndex: 1,
      explanation: 'Virtualization keeps the DOM size constant (~15-30 nodes) regardless of dataset size, eliminating layout and memory bottlenecks.',
    },
    {
      id: 'prof-q2',
      difficulty: 'intermediate',
      question: 'Which Core Web Vital measures responsiveness to user interactions (clicks, taps, keystrokes)?',
      options: ['LCP', 'CLS', 'INP (Interaction to Next Paint)', 'TTFB'],
      correctIndex: 2,
      explanation: 'INP (Interaction to Next Paint) replaced FID and measures the latency from user interaction to the next visual frame paint.',
    },
    {
      id: 'prof-q3',
      difficulty: 'intermediate',
      question: 'Before adding React.memo or useMemo, what is often the cleanest way to prevent unnecessary child re-renders?',
      options: [
        'Move state down to the smallest component that needs it, or pass slow subtrees as children props',
        'Put all state in a single top-level Context',
        'Use forceUpdate()',
        'Disable StrictMode',
      ],
      correctIndex: 0,
      explanation: 'State colocation and lifting content up via the children prop naturally isolate re-renders without manual memoization.',
    },
    {
      id: 'prof-q4',
      difficulty: 'intermediate',
      question: 'In the React DevTools Profiler Flamegraph, what does a gray bar indicate?',
      options: [
        'The component threw an error',
        'The component did not re-render during that commit',
        'The component took more than 100ms',
        'The component is a Class component',
      ],
      correctIndex: 1,
      explanation: 'Gray bars in the Flamegraph represent components that were skipped (did not render) during the recorded commit.',
    },
  ],
};

export default topic;
