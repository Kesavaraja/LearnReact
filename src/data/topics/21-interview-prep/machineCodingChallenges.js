const topic = {
  id: 'machine-coding-challenges',
  title: 'Machine Coding Challenges',
  section: 'interview-prep',
  sectionTitle: 'Interview Prep & Machine Coding',
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  content: [
    {
      type: 'text',
      body: 'Live / machine coding rounds test whether you can build clean, bug-free interactive widgets in 30–60 minutes. Below are the <strong>most commonly asked React machine coding problems</strong> and the exact patterns interviewers look for.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: '1. Debounced Search + Race Condition Handling (AbortController)',
      code: `import { useState, useEffect } from 'react';

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function TypeaheadSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    setLoading(true);

    fetch(\`/api/search?q=\${encodeURIComponent(debouncedQuery)}\`, {
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoading(false);
      });

    return () => controller.abort(); // Prevents out-of-order stale responses!
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        aria-label="Search"
      />
      {loading && <p>Loading...</p>}
      <ul>
        {results.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
}`,
      explanation: 'Key signals interviewers look for: debouncing keystrokes, encodeURIComponent, AbortController cleanup to prevent race conditions, and ignoring AbortError in catch.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: '2. Infinite Scroll with IntersectionObserver',
      code: `import { useEffect, useRef } from 'react';

function InfiniteFeed({ items, hasMore, isLoading, onLoadMore }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!hasMore || isLoading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore();
      },
      { rootMargin: '200px' } // Pre-fetch 200px before reaching the bottom
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div>
      {items.map((item) => <div key={item.id}>{item.title}</div>)}
      <div ref={sentinelRef} style={{ height: 1 }} />
      {isLoading && <p>Loading more...</p>}
    </div>
  );
}`,
      explanation: 'Using IntersectionObserver instead of window scroll events avoids main-thread scroll-listener jank and supports rootMargin pre-fetching.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: '3. Recursive File Explorer (Tree View) & useOnClickOutside',
      code: `// Recursive File Explorer
function FileNode({ node }) {
  const [open, setOpen] = useState(false);
  const isFolder = Array.isArray(node.children);

  return (
    <div style={{ paddingLeft: 16 }}>
      <div
        role={isFolder ? 'button' : undefined}
        tabIndex={isFolder ? 0 : undefined}
        onClick={() => isFolder && setOpen((o) => !o)}
      >
        {isFolder ? (open ? '📂' : '📁') : '📄'} {node.name}
      </div>
      {isFolder && open && node.children.map((child) => (
        <FileNode key={child.id} node={child} />
      ))}
    </div>
  );
}

// Custom Hook: useOnClickOutside (for Dropdowns & Popovers)
function useOnClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}`,
      explanation: 'Other classic machine-coding prompts to practice: Accessible Modal/Toast Queue, Star Rating (hover + click + keyboard), Multi-step Form Wizard, and Tic-Tac-Toe / Kanban Board.',
    },
  ],
  quiz: [
    {
      id: 'mc-q1',
      difficulty: 'intermediate',
      question: 'In a debounced autocomplete search, why should you also use AbortController inside useEffect?',
      options: [
        'To cache results in localStorage',
        'To cancel an older slow request so it cannot overwrite results from a newer faster request',
        'To debounce keystrokes',
        'To bypass CORS',
      ],
      correctIndex: 1,
      explanation: 'Even with debouncing, two consecutive requests can resolve out of order (race condition). AbortController cancels the previous in-flight request.',
    },
    {
      id: 'mc-q2',
      difficulty: 'intermediate',
      question: 'Why is IntersectionObserver preferred over window.addEventListener("scroll", ...) for Infinite Scroll?',
      options: [
        'IntersectionObserver runs asynchronously off the main scroll path and avoids layout thrashing',
        'scroll events do not fire in React',
        'IntersectionObserver automatically fetches JSON',
        'scroll events only work on mobile',
      ],
      correctIndex: 0,
      explanation: 'IntersectionObserver avoids firing callbacks on every pixel scrolled and eliminates repeated getBoundingClientRect() layout reads.',
    },
    {
      id: 'mc-q3',
      difficulty: 'beginner',
      question: 'In useOnClickOutside, why do we check ref.current.contains(e.target)?',
      options: [
        'To prevent clicks inside the dropdown/modal from triggering the outside-click close handler',
        'To focus the document body',
        'To stop event propagation to React',
        'To check if the element is visible',
      ],
      correctIndex: 0,
      explanation: 'Since the listener is attached to document, any click inside the component bubbles to document; contains() ensures we only close when clicking outside.',
    },
    {
      id: 'mc-q4',
      difficulty: 'intermediate',
      question: 'What is the cleanest way to render a nested File Explorer of arbitrary depth in React?',
      options: [
        'Hardcode 5 levels of nested .map() calls',
        'Create a recursive component (<FileNode />) that renders itself for node.children',
        'Use React Portals for each folder',
        'Flatten the tree into CSS Grid',
      ],
      correctIndex: 1,
      explanation: 'Recursive components naturally handle trees of arbitrary depth while keeping local expand/collapse state isolated per folder.',
    },
  ],
};

export default topic;
