const topic = {
  id: 'virtual-dom-reconciliation',
  title: 'Virtual DOM & Reconciliation',
  section: 'internals',
  sectionTitle: 'React Internals & Architecture',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'The <strong>Virtual DOM (VDOM)</strong> is a lightweight in-memory JavaScript representation of the UI (plain objects describing React elements: <code>{ type, props, key }</code>). When state or props change, React creates a new VDOM tree, compares it with the previous tree (<strong>diffing</strong>), and calculates the minimal set of real DOM mutations (<strong>reconciliation</strong>).',
    },
    {
      type: 'text',
      body: '<strong>Why O(n) Heuristic Diffing?</strong> Generic tree-diff algorithms take <code>O(n³)</code> time—far too slow for 1,000+ nodes. React achieves <code>O(n)</code> by making two assumptions:\n1. <strong>Two elements of different types produce different trees</strong> (e.g., changing <code>&lt;div&gt;</code> to <code>&lt;span&gt;</code> or <code>&lt;ComponentA /&gt;</code> to <code>&lt;ComponentB /&gt;</code> unmounts the old subtree and mounts a brand-new one, destroying state).\n2. <strong>The <code>key</code> prop hints which child elements are stable across renders</strong>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'How Element Type & Key Control State Preservation',
      code: `// Case 1: Same component type at same position -> state is PRESERVED
function App({ isFancy }) {
  return isFancy ? <Counter color="gold" /> : <Counter color="gray" />;
}
// React keeps the same Counter instance and only updates the "color" prop!

// Case 2: Different key -> state is RESET intentionally
function ChatApp({ recipientId }) {
  // Changing key forces React to unmount old Chat and mount a fresh one
  return <Chat key={recipientId} recipientId={recipientId} />;
}

// Case 3: Why index as key breaks stateful lists
function TodoList({ items }) {
  // BAD: If an item is prepended, index 0 now points to a different item,
  // but React reuses the DOM/state of the old index 0!
  return items.map((item, index) => <TodoItem key={index} item={item} />);
}`,
      explanation: 'React identifies a component instance by its position in the tree + its type + its key. Changing the key is an idiomatic way to reset component state (like switching chat threads or resetting a form).',
    },
    {
      type: 'tip',
      body: 'Interview Clarification: "Is the Virtual DOM faster than the real DOM?" — No! Direct, surgical DOM updates are faster than VDOM + real DOM. What React gives you is a declarative programming model that is fast enough on average while avoiding accidental layout thrashing.',
    },
  ],
  quiz: [
    {
      id: 'vdom-q1',
      difficulty: 'intermediate',
      question: 'What is the time complexity of React\'s reconciliation diffing algorithm?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n³)'],
      correctIndex: 2,
      explanation: 'React uses two heuristics (different types tear down subtrees; keys identify stable list children) to reduce tree diffing from O(n³) to O(n).',
    },
    {
      id: 'vdom-q2',
      difficulty: 'intermediate',
      question: 'What happens when a parent renders <Counter isPrimary /> and on the next render renders <Counter isPrimary={false} /> at the same position?',
      options: [
        'Counter unmounts and remounts with fresh state',
        'React preserves the Counter instance and state, and updates its props',
        'React throws a reconciliation error',
        'Both instances stay mounted in the DOM',
      ],
      correctIndex: 1,
      explanation: 'Because the component type (Counter) and tree position are identical, React preserves the component instance and internal state, updating only the changed props.',
    },
    {
      id: 'vdom-q3',
      difficulty: 'intermediate',
      question: 'How can you force React to reset all internal state of a child component when a prop (like userId) changes?',
      options: [
        'Pass a different key prop such as key={userId}',
        'Wrap the child in React.memo',
        'Call forceUpdate()',
        'Use useRef on the parent',
      ],
      correctIndex: 0,
      explanation: 'Changing the key tells React this is a different component instance, unmounting the old one (clearing its state) and mounting a new one.',
    },
    {
      id: 'vdom-q4',
      difficulty: 'beginner',
      question: 'What happens if an element type changes from <div> to <section> at the same position?',
      options: [
        'React mutates the tag name in place and keeps child state',
        'React tears down the entire old <div> subtree (destroying state) and mounts a new <section> subtree',
        'React ignores the change',
        'React merges their attributes',
      ],
      correctIndex: 1,
      explanation: 'Under React\'s first diffing heuristic, different element types produce different trees, so the old subtree is unmounted completely.',
    },
  ],
};

export default topic;
