const topic = {
  id: 'interview-questions-bank',
  title: 'Curated Interview Q&A Bank',
  section: 'interview-prep',
  sectionTitle: 'Interview Prep & Machine Coding',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'Use this rapid-review Q&A bank right before your interview. Answers are structured concisely around <strong>what</strong>, <strong>why</strong>, and <strong>trade-offs</strong>.',
    },
    {
      type: 'text',
      body: '<strong>Junior / Core Concepts</strong>\n• <strong>Props vs. State:</strong> Props are read-only inputs passed from parent to child; State is mutable data owned and updated by the component itself.\n• <strong>Controlled vs. Uncontrolled Inputs:</strong> Controlled inputs store value in React state (single source of truth, instant validation); Uncontrolled inputs store value in the DOM via <code>ref</code> (minimal re-renders, great with React Hook Form).\n• <strong>Why must Hook calls be top-level?</strong> React tracks Hooks by their <em>call order</em> across renders (linked list on the Fiber node). Conditional Hooks shift the order and corrupt state.',
    },
    {
      type: 'text',
      body: '<strong>Mid-Level / Practical Architecture</strong>\n• <strong>Context API vs. Redux/Zustand:</strong> Context is dependency injection, not a state optimizer—every consumer re-renders when the Provider value changes. Zustand/Redux use selectors so components only re-render when their subscribed slice changes.\n• <strong>useEffect vs. useLayoutEffect:</strong> <code>useEffect</code> runs asynchronously after browser paint; <code>useLayoutEffect</code> runs synchronously after DOM commit and before paint (for DOM measurements to prevent flicker).\n• <strong>useMemo vs. useCallback:</strong> <code>useMemo</code> caches a computed <em>value</em>; <code>useCallback(fn, deps)</code> caches the <em>function reference</em> itself (equivalent to <code>useMemo(() => fn, deps)</code>).',
    },
    {
      type: 'text',
      body: '<strong>Senior / Internals & Scale</strong>\n• <strong>How does React Fiber improve UX?</strong> It breaks rendering into interruptible units of work with priority lanes, allowing urgent interactions (typing) to preempt heavy background renders (<code>useTransition</code>).\n• <strong>How do you debug a slow React app?</strong> Open React DevTools Profiler → record interaction → find wide/yellow bars → check "Why did this render?" → fix via state colocation, <code>children</code> composition, virtualization, or memoization.\n• <strong>How do you prevent XSS & token theft?</strong> Never pass unsanitized HTML to <code>dangerouslySetInnerHTML</code> (use DOMPurify), validate URL protocols, and store session/refresh tokens in <code>HttpOnly; Secure; SameSite</code> cookies rather than <code>localStorage</code>.',
    },
    {
      type: 'tip',
      body: 'Pro Tip for Behavioral/Architecture Questions: Always mention trade-offs! For example, "We chose TanStack Query over Redux for server state because caching, deduplication, and background refetching came out of the box, keeping client-only UI state minimal."',
    },
  ],
  quiz: [
    {
      id: 'qa-q1',
      difficulty: 'beginner',
      question: 'Why does React forbid calling Hooks inside if-statements or loops?',
      options: [
        'Hooks are compiled into class methods',
        'React relies on the exact call order of Hooks across renders to match state to each Hook',
        'JavaScript does not allow closures inside if-statements',
        'ESLint crashes without it',
      ],
      correctIndex: 1,
      explanation: 'React stores Hook state in a linked list on the component Fiber and relies on consistent call order on every render.',
    },
    {
      id: 'qa-q2',
      difficulty: 'intermediate',
      question: 'Why can frequent updates to a React Context cause performance issues compared to Zustand?',
      options: [
        'Context cannot store objects',
        'All components calling useContext(MyContext) re-render whenever the Provider value changes, even if they only use an unchanged field',
        'Context triggers a full page reload',
        'Context disables React.memo on the Provider itself',
      ],
      correctIndex: 1,
      explanation: 'Context has no built-in selector mechanism; Zustand/Redux let components subscribe to fine-grained slices.',
    },
    {
      id: 'qa-q3',
      difficulty: 'intermediate',
      question: 'What is the difference between useMemo and useCallback?',
      options: [
        'useMemo memoizes a function; useCallback memoizes a DOM node',
        'useMemo memoizes the return value of a function; useCallback memoizes the function reference itself',
        'useCallback runs asynchronously',
        'There is no difference',
      ],
      correctIndex: 1,
      explanation: 'useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).',
    },
    {
      id: 'qa-q4',
      difficulty: 'advanced',
      question: 'Which approach is best for managing API data caching, deduplication, and background refetching?',
      options: [
        'Raw useEffect + useState in every component',
        'A dedicated server-state library like TanStack Query or SWR',
        'Storing all API responses in URL searchParams',
        'Using useLayoutEffect',
      ],
      correctIndex: 1,
      explanation: 'Server-state libraries handle caching, request deduplication, stale-while-revalidate, retries, and optimistic updates out of the box.',
    },
  ],
};

export default topic;
