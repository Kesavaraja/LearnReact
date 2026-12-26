const topic = {
  id: 'class-lifecycle-mapping',
  title: 'Class Lifecycles → Hooks Mapping',
  section: 'internals',
  sectionTitle: 'React Internals & Architecture',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'Even though modern React uses function components and Hooks, interviewers frequently ask about <strong>Class Component lifecycle methods</strong> (especially for maintaining legacy codebases, Error Boundaries, and testing your understanding of how Hooks map to lifecycle phases).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lifecycle Methods vs. Hooks Equivalents',
      code: `// 1. Mounting: componentDidMount -> useEffect(..., [])
useEffect(() => {
  console.log('Mounted');
}, []);

// 2. Updating: componentDidUpdate -> useEffect(..., [dep])
useEffect(() => {
  console.log('userId changed:', userId);
}, [userId]);

// 3. Unmounting: componentWillUnmount -> useEffect cleanup
useEffect(() => {
  const id = setInterval(() => {}, 1000);
  return () => clearInterval(id);
}, []);

// 4. Performance: shouldComponentUpdate / PureComponent -> React.memo
const ExpensiveCard = React.memo(function Card({ title }) {
  return <div>{title}</div>;
});

// 5. Error Handling: componentDidCatch / getDerivedStateFromError
// STILL requires a Class Component in React 19!`,
      explanation: 'Every lifecycle method except Error Boundaries (getDerivedStateFromError / componentDidCatch) and getSnapshotBeforeUpdate has a direct Hook or React.memo equivalent.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Skipping the Initial Mount in useEffect (True componentDidUpdate)',
      code: `import { useEffect, useRef } from 'react';

function SearchLogger({ query }) {
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    // Runs ONLY on updates, not on initial mount
    console.log('Query updated to:', query);
  }, [query]);

  return null;
}`,
      explanation: 'Unlike componentDidUpdate, useEffect([dep]) runs on mount AND on updates. Tracking a ref flag lets you replicate componentDidUpdate strictly when needed.',
    },
    {
      type: 'tip',
      body: 'Interview Trap: "Can you replace getDerivedStateFromProps with useEffect?" — Usually you should derive values directly during render instead of storing redundant state! Calling setState in useEffect causes an extra unnecessary render.',
    },
  ],
  quiz: [
    {
      id: 'lifecycle-q1',
      difficulty: 'beginner',
      question: 'Which Hook pattern is equivalent to componentWillUnmount?',
      options: [
        'Passing an empty array [] to useEffect',
        'Returning a cleanup function from useEffect',
        'Calling useLayoutEffect with no dependencies',
        'Using useRef(null)',
      ],
      correctIndex: 1,
      explanation: 'The function returned from useEffect runs before the effect re-executes and when the component unmounts, matching componentWillUnmount.',
    },
    {
      id: 'lifecycle-q2',
      difficulty: 'intermediate',
      question: 'Which class component feature still has NO built-in Hook equivalent in React 19?',
      options: [
        'componentDidMount',
        'shouldComponentUpdate',
        'Error Boundaries (getDerivedStateFromError / componentDidCatch)',
        'componentWillUnmount',
      ],
      correctIndex: 2,
      explanation: 'Error Boundaries must still be written as class components (or via a wrapper library like react-error-boundary).',
    },
    {
      id: 'lifecycle-q3',
      difficulty: 'intermediate',
      question: 'What is the modern equivalent of React.PureComponent?',
      options: ['useCallback', 'React.memo', 'useId', 'useReducer'],
      correctIndex: 1,
      explanation: 'PureComponent shallowly compares props and state to skip re-renders; React.memo provides shallow prop comparison for function components.',
    },
    {
      id: 'lifecycle-q4',
      difficulty: 'intermediate',
      question: 'What is the recommended replacement for getDerivedStateFromProps in function components?',
      options: [
        'Calling setState inside useEffect',
        'Computing the derived value directly during render (or memoizing with useMemo)',
        'Using useLayoutEffect',
        'Using Context API',
      ],
      correctIndex: 1,
      explanation: 'Computing derived values directly during render avoids redundant state and eliminates the extra render pass caused by useEffect + setState.',
    },
  ],
};

export default topic;
