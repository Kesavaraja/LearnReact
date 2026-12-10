const topic = {
  id: 'usetransition',
  title: 'useTransition',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'advanced',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'useTransition is a React 18 concurrent feature that lets you mark certain state updates as non-urgent transitions. While a transition is pending, React keeps the current UI responsive and shows the old content until the new content is ready. This is especially useful for expensive re-renders like filtering large lists or navigating between tabs.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic useTransition Usage',
      code: `import { useState, useTransition } from 'react';

function TabContainer() {
  const [tab, setTab] = useState('home');
  const [isPending, startTransition] = useTransition();

  function handleTabChange(nextTab) {
    // Mark the tab switch as a non-urgent transition
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <div>
      <nav>
        <button
          onClick={() => handleTabChange('home')}
          style={{ fontWeight: tab === 'home' ? 'bold' : 'normal' }}
        >
          Home
        </button>
        <button
          onClick={() => handleTabChange('posts')}
          style={{ fontWeight: tab === 'posts' ? 'bold' : 'normal' }}
        >
          Posts (slow)
        </button>
        <button
          onClick={() => handleTabChange('contact')}
          style={{ fontWeight: tab === 'contact' ? 'bold' : 'normal' }}
        >
          Contact
        </button>
      </nav>

      {isPending && <div className="spinner">Loading...</div>}

      <div style={{ opacity: isPending ? 0.7 : 1 }}>
        {tab === 'home' && <HomeTab />}
        {tab === 'posts' && <PostsTab />}
        {tab === 'contact' && <ContactTab />}
      </div>
    </div>
  );
}

function HomeTab() {
  return <h2>Welcome Home</h2>;
}

function PostsTab() {
  // Simulate an expensive render
  const items = [];
  for (let i = 0; i < 2000; i++) {
    items.push(<SlowItem key={i} text={\`Post #\${i + 1}\`} />);
  }
  return <ul>{items}</ul>;
}

function SlowItem({ text }) {
  const start = performance.now();
  while (performance.now() - start < 1) {} // Artificial slowdown
  return <li>{text}</li>;
}

function ContactTab() {
  return <h2>Contact Us</h2>;
}`,
      explanation: 'startTransition wraps the state update, telling React it is non-urgent. React continues showing the current tab while rendering the new one in the background. isPending is true while the transition is in progress, allowing you to show loading indicators or dim the old content.',
    },
    {
      type: 'text',
      body: 'React splits updates into two priority levels: urgent updates (typing, clicking, pressing) that need immediate feedback, and transition updates (navigating, filtering, loading new content) where a brief delay is acceptable. useTransition lets you explicitly mark updates as transitions.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Responsive Search with useTransition',
      code: `import { useState, useTransition, useMemo } from 'react';

function SearchableList({ items }) {
  const [query, setQuery] = useState('');
  const [filteredQuery, setFilteredQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    const value = e.target.value;

    // Urgent: update the input immediately
    setQuery(value);

    // Non-urgent: filter the list as a transition
    startTransition(() => {
      setFilteredQuery(value);
    });
  };

  const filteredItems = useMemo(() => {
    if (!filteredQuery) return items;
    return items.filter(item =>
      item.name.toLowerCase().includes(filteredQuery.toLowerCase())
    );
  }, [items, filteredQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search..."
      />
      {isPending && <p>Updating list...</p>}
      <ul style={{ opacity: isPending ? 0.6 : 1 }}>
        {filteredItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation: 'The input updates immediately (urgent) while the expensive list filtering happens as a transition. The user can keep typing without the input freezing. isPending lets you show a visual cue that the list is updating.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Transition Priority in Action',
      code: `import { useState, useTransition } from 'react';

function PriorityDemo() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    // Urgent: counter updates immediately
    setCount(c => c + 1);

    // Transition: generating a large list can wait
    startTransition(() => {
      const newItems = Array.from({ length: 10000 }, (_, i) => ({
        id: i,
        value: Math.random().toFixed(4),
      }));
      setItems(newItems);
    });
  };

  return (
    <div>
      <button onClick={handleClick}>
        Generate Items (clicked {count} times)
      </button>
      {isPending ? (
        <p>Generating 10,000 items...</p>
      ) : (
        <p>Showing {items.length} items</p>
      )}
      <ul>
        {items.slice(0, 20).map(item => (
          <li key={item.id}>{item.value}</li>
        ))}
        {items.length > 20 && <li>...and {items.length - 20} more</li>}
      </ul>
    </div>
  );
}`,
      explanation: 'The counter increments instantly when clicked because it is an urgent update. The item generation is wrapped in startTransition, so React can interrupt it if the user clicks again. The button remains responsive even while the list is being prepared.',
    },
    {
      type: 'warning',
      body: 'The function passed to startTransition must be synchronous. You cannot use it to wrap an await or setTimeout. It marks the state updates inside as transitions at the time of calling, not after an async operation completes.',
    },
    {
      type: 'tip',
      body: 'useTransition is ideal for client-side navigation, tab switching, and filtering large data sets. It does not help with network requests directly. For data fetching transitions, consider using React Suspense with startTransition.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Combining useTransition with Suspense',
      code: `import { useState, useTransition, Suspense, lazy } from 'react';

const HomePanel = lazy(() => import('./HomePanel'));
const SettingsPanel = lazy(() => import('./SettingsPanel'));
const ProfilePanel = lazy(() => import('./ProfilePanel'));

function Dashboard() {
  const [panel, setPanel] = useState('home');
  const [isPending, startTransition] = useTransition();

  const navigate = (nextPanel) => {
    startTransition(() => {
      setPanel(nextPanel);
    });
  };

  return (
    <div>
      <nav>
        <button onClick={() => navigate('home')}>Home</button>
        <button onClick={() => navigate('settings')}>Settings</button>
        <button onClick={() => navigate('profile')}>Profile</button>
      </nav>

      <div style={{ opacity: isPending ? 0.7 : 1 }}>
        <Suspense fallback={<p>Loading panel...</p>}>
          {panel === 'home' && <HomePanel />}
          {panel === 'settings' && <SettingsPanel />}
          {panel === 'profile' && <ProfilePanel />}
        </Suspense>
      </div>
    </div>
  );
}`,
      explanation: 'When combined with Suspense and lazy, startTransition prevents the fallback from showing immediately. Instead, React keeps the current panel visible (with reduced opacity via isPending) while the new lazy-loaded panel loads in the background.',
    },
  ],
  quiz: [
    {
      id: 'usetransition-q1',
      difficulty: 'basic',
      question: 'What two values does useTransition return?',
      options: [
        'A state value and a setter function',
        'An isPending boolean and a startTransition function',
        'A loading state and an error state',
        'A ref and a callback function',
      ],
      correctIndex: 1,
      explanation: 'useTransition returns [isPending, startTransition]. isPending indicates whether a transition is in progress. startTransition is a function that wraps state updates to mark them as non-urgent transitions.',
    },
    {
      id: 'usetransition-q2',
      difficulty: 'intermediate',
      question: 'What is the key benefit of wrapping a state update in startTransition?',
      options: [
        'It makes the state update happen faster',
        'It prevents the state from updating until the user confirms',
        'It keeps the UI responsive by allowing React to interrupt the non-urgent update',
        'It batches the update with other updates in the same event handler',
      ],
      correctIndex: 2,
      explanation: 'Transition updates are interruptible. React can pause rendering the transition to handle more urgent updates (like user input), keeping the UI responsive. Without transitions, expensive renders block all interaction.',
    },
    {
      id: 'usetransition-q3',
      difficulty: 'intermediate',
      question: 'Can the function passed to startTransition be asynchronous?',
      options: [
        'Yes, you can use async/await inside it',
        'No, it must be synchronous and call state setters directly',
        'Yes, but only if you use React.lazy',
        'No, you must use useEffect for async transitions',
      ],
      correctIndex: 1,
      explanation: 'startTransition expects a synchronous callback. It marks any setState calls inside that callback as transition updates at call time. Async operations (await, setTimeout) would execute later, outside the transition scope.',
    },
    {
      id: 'usetransition-q4',
      difficulty: 'advanced',
      question: 'How does useTransition interact with Suspense boundaries when using lazy-loaded components?',
      options: [
        'It has no effect on Suspense boundaries',
        'It prevents the Suspense fallback from showing, keeping the previous content visible while the new content loads',
        'It replaces the need for Suspense boundaries entirely',
        'It forces the Suspense fallback to show immediately',
      ],
      correctIndex: 1,
      explanation: 'Without a transition, switching to a lazy component immediately triggers the Suspense fallback. With startTransition, React avoids showing the fallback by keeping the previous content visible (and isPending becomes true) while the new component loads in the background.',
    },
  ],
};

export default topic;
