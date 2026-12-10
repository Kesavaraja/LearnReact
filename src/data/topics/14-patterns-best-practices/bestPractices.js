const topic = {
  id: 'best-practices',
  title: 'React Patterns & Best Practices',
  section: 'patterns-best-practices',
  sectionTitle: 'Patterns & Best Practices',
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  content: [
    {
      type: 'text',
      body: 'As React applications grow, maintaining clean, scalable code becomes critical. This topic covers proven patterns and conventions that the React community has adopted — from project structure and naming to component design principles. Following these practices makes your codebase easier to navigate, debug, and extend.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Recommended Folder Structure',
      code: `src/
├── components/          # Shared/reusable UI components
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.module.css
│   │   └── Button.test.jsx
│   └── Modal/
│       ├── Modal.jsx
│       └── Modal.module.css
├── features/            # Feature-based modules
│   ├── auth/
│   │   ├── components/  # Feature-specific components
│   │   ├── hooks/       # Feature-specific hooks
│   │   ├── services/    # API calls
│   │   └── index.js     # Public API barrel file
│   └── dashboard/
│       ├── components/
│       ├── hooks/
│       └── index.js
├── hooks/               # Shared custom hooks
├── utils/               # Pure helper functions
├── services/            # API client and shared services
├── context/             # React context providers
├── pages/               # Route-level page components
├── constants/           # App-wide constants
└── App.jsx`,
      explanation:
        'Feature-based structure groups related files by domain (auth, dashboard) rather than by type (all components in one folder). Shared components and hooks live at the top level. Each component gets its own folder containing the component, styles, and tests.',
    },
    {
      type: 'text',
      body: 'Naming conventions keep your codebase consistent. Use PascalCase for component files and names (UserProfile.jsx), camelCase for hooks (useAuth.js), utility files (formatDate.js), and variables. Prefix custom hooks with "use" so React can enforce the Rules of Hooks. Use descriptive, intention-revealing names — isLoading over flag, handleSubmit over doStuff.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Single Responsibility Principle',
      code: `// BAD: One component doing too many things
function UserDashboard() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => { fetchUser().then(setUser); }, []);
  useEffect(() => { fetchPosts().then(setPosts); }, []);
  useEffect(() => { fetchNotifications().then(setNotifications); }, []);

  // Hundreds of lines of rendering logic for user, posts, notifications...
  return (
    <div>
      {/* Everything jammed into one component */}
    </div>
  );
}

// GOOD: Split into focused components, each with one job
function UserDashboard() {
  return (
    <div className="dashboard">
      <UserProfile />
      <PostFeed />
      <NotificationPanel />
    </div>
  );
}

function UserProfile() {
  const { user, isLoading } = useUser();
  if (isLoading) return <Skeleton />;
  return (
    <div className="profile">
      <Avatar src={user.avatar} />
      <h2>{user.name}</h2>
    </div>
  );
}

function PostFeed() {
  const { posts, isLoading } = usePosts();
  if (isLoading) return <Skeleton count={3} />;
  return (
    <ul>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </ul>
  );
}`,
      explanation:
        'Each component should have one reason to change. UserDashboard only handles layout. UserProfile only handles user display. PostFeed only handles posts. This makes components easy to test, reuse, and maintain independently.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'DRY — Extract Repeated Logic into Custom Hooks',
      code: `// Repeated pattern: fetch data, track loading and error
// Instead of duplicating in every component, extract a hook

function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [url]);

  return { data, isLoading, error };
}

// Now every component that fetches data is clean
function UserList() {
  const { data: users, isLoading, error } = useFetch('/api/users');

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;
  return (
    <ul>
      {users.map((u) => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}`,
      explanation:
        'DRY (Don\'t Repeat Yourself) means extracting shared patterns into reusable units. Custom hooks are the modern way to share stateful logic between components without duplicating code. This replaces the older HOC and render props patterns for most use cases.',
    },
    {
      type: 'text',
      body: 'The Container/Presentational pattern was popular in class-based React: container components managed data and logic, while presentational components only rendered UI from props. With hooks, this pattern is largely replaced by custom hooks — you extract logic into a hook and keep the component focused on rendering. However, the underlying principle of separating concerns remains valuable.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Legacy Container/Presentational vs Modern Hooks Pattern',
      code: `// LEGACY: Container/Presentational split
// Container — handles data
function UserListContainer() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch('/api/users').then(r => r.json()).then(setUsers);
  }, []);
  return <UserListView users={users} />;
}

// Presentational — pure rendering
function UserListView({ users }) {
  return (
    <ul>
      {users.map((u) => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}

// MODERN: Custom hook replaces the container
function useUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then((r) => r.json())
      .then(setUsers)
      .finally(() => setIsLoading(false));
  }, []);

  return { users, isLoading };
}

// One component, logic extracted to hook
function UserList() {
  const { users, isLoading } = useUsers();

  if (isLoading) return <Spinner />;
  return (
    <ul>
      {users.map((u) => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}`,
      explanation:
        'Custom hooks achieve the same separation of concerns without needing two components. The hook handles logic, the component handles rendering. This is more flexible because the hook can be reused in any component, and you avoid prop-drilling between container and presentational pairs.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Key Prop Best Practices',
      code: `// BAD: Using array index as key
{items.map((item, index) => (
  <ListItem key={index} item={item} />  // Causes bugs when list changes
))}

// WHY IT'S BAD: If you remove item at index 1,
// React thinks the item at index 1 is now the old index 2 item
// This causes wrong data in inputs, animations breaking, etc.

// GOOD: Use a stable, unique identifier
{items.map((item) => (
  <ListItem key={item.id} item={item} />  // Stable identity
))}

// GOOD: If no ID exists, create a stable key from unique data
{users.map((user) => (
  <UserCard key={\`\${user.email}-\${user.joinDate}\`} user={user} />
))}

// WHEN INDEX IS OK: Static lists that never reorder, filter, or change
const menuItems = ['Home', 'About', 'Contact'];
{menuItems.map((item, index) => (
  <li key={index}>{item}</li>  // Fine — list never changes
))}`,
      explanation:
        'Keys help React identify which items changed, were added, or removed. Using array index breaks when items are reordered, inserted, or deleted because React associates state with the key position, not the data. Always prefer stable unique IDs from your data.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Common Anti-Patterns to Avoid',
      code: `// ANTI-PATTERN 1: Defining components inside other components
function Parent() {
  // BAD: Child is recreated every render, losing all state
  function Child() {
    return <input type="text" />;
  }
  return <Child />;
}

// FIX: Define components outside
function Child() {
  return <input type="text" />;
}
function Parent() {
  return <Child />;
}

// ANTI-PATTERN 2: Unnecessary state — derived values
function Cart({ items }) {
  // BAD: Storing derived data in state
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setTotal(items.reduce((sum, i) => sum + i.price, 0));
  }, [items]);

  // GOOD: Just compute it
  const total = items.reduce((sum, i) => sum + i.price, 0);
  return <p>Total: \${total}</p>;
}

// ANTI-PATTERN 3: Props drilling through many layers
// BAD: Passing user through 5 components that don't use it
<App user={user}>
  <Layout user={user}>
    <Page user={user}>
      <Sidebar user={user}>
        <UserMenu user={user} />  {/* Only this one needs it */}

// FIX: Use Context or composition
function App() {
  return (
    <UserProvider>
      <Layout>
        <Page>
          <Sidebar>
            <UserMenu /> {/* Reads from context directly */}
          </Sidebar>
        </Page>
      </Layout>
    </UserProvider>
  );
}`,
      explanation:
        'Common anti-patterns include: defining components inside other components (destroys state on every render), storing derived values in state instead of computing them, and excessive prop drilling. Each has a clean solution — move components to module scope, derive values inline, and use context or composition.',
    },
    {
      type: 'tip',
      body: 'Prefer composition over configuration. Instead of a mega-component with dozens of props, build small components that compose together: <Card><CardHeader /><CardBody /><CardFooter /></Card> is cleaner than <Card header="..." body="..." footer="..." headerVariant="..." />.',
    },
    {
      type: 'warning',
      body: 'Do not optimize prematurely. Adding React.memo, useMemo, and useCallback everywhere adds complexity with minimal benefit. Profile first with React DevTools to identify actual performance bottlenecks, then optimize those specific areas.',
    },
  ],
  quiz: [
    {
      id: 'bp-q1',
      difficulty: 'basic',
      question: 'Why is using array index as a key in a dynamic list considered an anti-pattern?',
      options: [
        'It makes the code harder to read',
        'React cannot track items correctly when the list is reordered, inserted, or deleted',
        'Index keys cause memory leaks in React',
        'It is a syntax error in newer versions of React',
      ],
      correctIndex: 1,
      explanation:
        'When items are reordered or removed, array indices shift. React uses keys to track identity, so shifting indices cause React to associate the wrong state and DOM elements with the wrong data, leading to bugs.',
    },
    {
      id: 'bp-q2',
      difficulty: 'intermediate',
      question: 'What replaced the Container/Presentational pattern in modern React?',
      options: [
        'Higher-Order Components (HOCs)',
        'Render props',
        'Custom hooks that encapsulate logic, used directly in the rendering component',
        'Redux middleware',
      ],
      correctIndex: 2,
      explanation:
        'Custom hooks extract stateful logic into reusable functions. A single component can use the hook for logic and render its own UI, eliminating the need for a separate container component.',
    },
    {
      id: 'bp-q3',
      difficulty: 'intermediate',
      question: 'Why should you never define a component inside another component\'s function body?',
      options: [
        'It causes a syntax error',
        'The inner component is recreated on every render, destroying its state and DOM each time',
        'React does not support nested component definitions',
        'It prevents the component from receiving props',
      ],
      correctIndex: 1,
      explanation:
        'A component defined inside another component is a new function reference every render. React sees it as a completely different component type, so it unmounts the old one and mounts a new one, destroying all state and causing DOM thrashing.',
    },
    {
      id: 'bp-q4',
      difficulty: 'advanced',
      question:
        'When is it appropriate to store a value in state rather than computing it during render?',
      options: [
        'Whenever the value depends on props',
        'When the value requires an expensive computation that should only run when dependencies change',
        'Always — all values should be stored in state for consistency',
        'Never — computed values should never be stored in state',
      ],
      correctIndex: 1,
      explanation:
        'Values derived from props or other state should usually be computed during render. However, if the computation is expensive (e.g., filtering thousands of items), use useMemo to cache the result rather than storing it in a separate state variable. Storing derived data in state with useEffect creates unnecessary re-renders and sync bugs.',
    },
  ],
};

export default topic;
