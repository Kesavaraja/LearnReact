const topic = {
  id: 'react-19-features',
  title: 'React 19 Hooks, ref Prop & Compiler',
  section: 'react-19',
  sectionTitle: 'React 19 & Modern React',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: '<strong>React 19</strong> introduced major quality-of-life improvements for forms, async state, refs, and automatic optimization. Because modern interviews expect familiarity with React 19, you should know <code>useActionState</code>, <code>useFormStatus</code>, <code>useOptimistic</code>, the <code>use()</code> API, <code>ref</code> as a regular prop, and the <strong>React Compiler</strong>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useActionState & useFormStatus for Form Actions',
      code: `import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  // Reads the pending status of the parent <form> without prop drilling!
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving...' : 'Save Name'}
    </button>
  );
}

async function updateNameAction(prevState, formData) {
  const name = formData.get('name');
  if (!name) return { error: 'Name is required' };
  await saveToServer(name);
  return { error: null, success: \`Saved \${name}\` };
}

function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateNameAction, {
    error: null,
  });

  return (
    <form action={formAction}>
      <input name="name" />
      <SubmitButton />
      {state.error && <p>{state.error}</p>}
    </form>
  );
}`,
      explanation: 'Form Actions automatically handle pending states, form resets, and error states. useFormStatus lets deeply nested submit buttons read the parent form submission state without props.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useOptimistic, use() API, and ref as a Regular Prop',
      code: `import { use, useOptimistic, Suspense } from 'react';

// 1. useOptimistic: show instant UI feedback while async mutation runs
function LikeButton({ likes, onLike }) {
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (currentLikes, amount) => currentLikes + amount
  );

  async function handleClick() {
    addOptimisticLike(1); // Immediately updates UI; reverts automatically if onLike throws!
    await onLike();
  }

  return <button onClick={handleClick}>♥ {optimisticLikes}</button>;
}

// 2. use(): read a Promise or Context (even inside conditionals/loops!)
function UserProfile({ userPromise, showDetails }) {
  if (!showDetails) return null;
  const user = use(userPromise); // Suspends until resolved; caught by <Suspense>
  return <h2>{user.name}</h2>;
}

// 3. ref as a prop (forwardRef is no longer needed in React 19!)
function CustomInput({ placeholder, ref }) {
  return <input ref={ref} placeholder={placeholder} />;
}`,
      explanation: 'Unlike Hooks, use() can be called inside if-statements and loops. Also in React 19, function components accept ref directly in props—making forwardRef unnecessary for new code—and ref callbacks can return a cleanup function.',
    },
    {
      type: 'tip',
      body: 'React Compiler: A build-time Babel/SWC plugin that analyzes your components and automatically inserts memoization (equivalent to useMemo, useCallback, and React.memo) as long as your components follow the Rules of React (pure renders, immutable state/props).',
    },
  ],
  quiz: [
    {
      id: 'r19-q1',
      difficulty: 'intermediate',
      question: 'How does React 19 simplify passing a ref to a custom function component?',
      options: [
        'You must use React.createRef()',
        'ref can be accepted directly as a normal prop without wrapping in forwardRef',
        'Refs are only supported on class components',
        'You must pass ref via Context',
      ],
      correctIndex: 1,
      explanation: 'In React 19, ref is passed as a regular prop to function components, deprecating forwardRef for new code.',
    },
    {
      id: 'r19-q2',
      difficulty: 'intermediate',
      question: 'What is unique about the React 19 use() API compared to standard Hooks?',
      options: [
        'It can only be called in class components',
        'It can be called conditionally (inside if blocks or loops) to read Promises or Context',
        'It replaces useState',
        'It runs only on the server',
      ],
      correctIndex: 1,
      explanation: 'use() is not bound by the "top-level only" Hook rule—it can be called inside conditionals and loops to unwrap Promises (with Suspense) or Context.',
    },
    {
      id: 'r19-q3',
      difficulty: 'intermediate',
      question: 'What happens to optimistic state from useOptimistic if the async action fails or finishes?',
      options: [
        'It stays permanently out of sync',
        'It automatically reverts/reconciles back to the real underlying state prop',
        'It reloads the browser page',
        'It throws an unhandled rejection',
      ],
      correctIndex: 1,
      explanation: 'useOptimistic displays the optimistic value only while the async transition/action is pending, then automatically settles back to the authoritative state.',
    },
    {
      id: 'r19-q4',
      difficulty: 'intermediate',
      question: 'What does the React Compiler do at build time?',
      options: [
        'Converts JSX into WebAssembly',
        'Automatically memoizes components and values so manual useMemo/useCallback/React.memo are rarely needed',
        'Bundles CSS into inline styles',
        'Replaces TypeScript type checking',
      ],
      correctIndex: 1,
      explanation: 'The React Compiler automatically memoizes values and components at build time when components follow the Rules of React.',
    },
  ],
};

export default topic;
