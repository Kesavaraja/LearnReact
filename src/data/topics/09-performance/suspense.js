const topic = {
  id: 'suspense',
  title: 'Suspense',
  section: 'performance',
  sectionTitle: 'Performance',
  difficulty: 'advanced',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'React Suspense is a mechanism for declaratively specifying loading states in your component tree. Instead of managing loading booleans and conditional rendering manually, you wrap components in a Suspense boundary and provide a fallback UI. When a child component suspends (by throwing a promise during render), React catches it, shows the fallback, and re-renders the child when the promise resolves. Suspense works with React.lazy for code splitting and with compatible data-fetching libraries for async data.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Suspense with React.lazy for Code Splitting',
      code: `import { Suspense, lazy, useState } from 'react';

// lazy() accepts a function that returns a dynamic import
// The import is only triggered when the component first renders
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Analytics = lazy(() => import('./pages/Analytics'));

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'settings': return <Settings />;
      case 'analytics': return <Analytics />;
      default: return <Dashboard />;
    }
  };

  return (
    <div>
      <nav>
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('settings')}>Settings</button>
        <button onClick={() => setPage('analytics')}>Analytics</button>
      </nav>

      {/* Suspense catches the thrown promise from lazy components
          and shows the fallback until the chunk loads */}
      <Suspense fallback={<LoadingSpinner />}>
        {renderPage()}
      </Suspense>
    </div>
  );
}`,
      explanation:
        'React.lazy takes a function that calls a dynamic import() and returns a promise resolving to a module with a default export. The first time the lazy component renders, it throws a promise (suspends). The nearest Suspense boundary catches this and shows the fallback. Once the JavaScript chunk downloads and the promise resolves, React re-renders the actual component. Subsequent renders use the cached module.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Suspense for Data Fetching',
      code: `import { Suspense } from 'react';

// A simple cache that works with Suspense
// (In production, use a library like TanStack Query, Relay, or Next.js)
function createResource(fetchFn) {
  let status = 'pending';
  let result;

  const promise = fetchFn().then(
    (data) => {
      status = 'success';
      result = data;
    },
    (error) => {
      status = 'error';
      result = error;
    }
  );

  return {
    read() {
      if (status === 'pending') throw promise;   // Suspend
      if (status === 'error') throw result;       // Error boundary catches
      return result;                               // Return data
    },
  };
}

// Create the resource OUTSIDE the component
// (start fetching immediately, not on render)
const userResource = createResource(() =>
  fetch('/api/user').then((r) => r.json())
);

const postsResource = createResource(() =>
  fetch('/api/posts').then((r) => r.json())
);

function UserProfile() {
  // read() either returns data or throws a promise
  const user = userResource.read();

  return (
    <div className="profile">
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
      <p>{user.bio}</p>
    </div>
  );
}

function PostList() {
  const posts = postsResource.read();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}

function ProfilePage() {
  return (
    <div>
      <Suspense fallback={<div>Loading profile...</div>}>
        <UserProfile />
      </Suspense>
      <Suspense fallback={<div>Loading posts...</div>}>
        <PostList />
      </Suspense>
    </div>
  );
}`,
      explanation:
        'Suspense for data fetching works through a convention: a component throws a promise during render to signal it is not ready. The resource pattern wraps a fetch call and provides a read() method that either returns the data, throws a promise (to suspend), or throws an error (for error boundaries). The resources are created outside the component so fetching starts immediately. This is a simplified pattern; in production use a Suspense-compatible library like TanStack Query or the React use() hook.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Nested Suspense Boundaries',
      code: `import { Suspense, lazy } from 'react';

const Header = lazy(() => import('./Header'));
const Sidebar = lazy(() => import('./Sidebar'));
const Feed = lazy(() => import('./Feed'));
const Recommendations = lazy(() => import('./Recommendations'));

function SkeletonHeader() {
  return <div className="skeleton-header" style={{ height: 60 }} />;
}

function SkeletonSidebar() {
  return <div className="skeleton-sidebar" style={{ width: 250, height: 400 }} />;
}

function SkeletonFeed() {
  return (
    <div className="skeleton-feed">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ height: 120, marginBottom: 16 }} />
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="app-layout">
      {/* Outer boundary: shows skeleton header until Header loads */}
      <Suspense fallback={<SkeletonHeader />}>
        <Header />
      </Suspense>

      <div className="main-content">
        {/* Sidebar loads independently with its own fallback */}
        <Suspense fallback={<SkeletonSidebar />}>
          <Sidebar />
        </Suspense>

        <div className="feed-area">
          {/* Nested boundary: Feed and Recommendations load independently */}
          <Suspense fallback={<SkeletonFeed />}>
            <Feed />

            {/* Inner boundary: Recommendations can load after Feed
                without re-showing the Feed skeleton */}
            <Suspense fallback={<p>Loading recommendations...</p>}>
              <Recommendations />
            </Suspense>
          </Suspense>
        </div>
      </div>
    </div>
  );
}`,
      explanation:
        'Nested Suspense boundaries give you fine-grained control over loading states. Each boundary acts independently: when a child suspends, only the nearest ancestor Suspense shows its fallback. The outer layout remains visible while inner sections load. This prevents the entire page from being replaced by a single loading spinner. The key is to place boundaries at meaningful UI sections so the user sees a progressively filling page rather than a blank screen.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Suspense Fallback Patterns and Transitions',
      code: `import { Suspense, useState, useTransition } from 'react';

// Pattern 1: Skeleton fallback matching content layout
function CommentsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading comments">
      {[1, 2, 3].map((i) => (
        <div key={i} className="comment-skeleton">
          <div className="avatar-skeleton" />
          <div className="text-skeleton">
            <div className="line" style={{ width: '40%' }} />
            <div className="line" style={{ width: '80%' }} />
            <div className="line" style={{ width: '60%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// Pattern 2: useTransition to avoid hiding already-shown content
function TabContainer() {
  const [tab, setTab] = useState('posts');
  const [isPending, startTransition] = useTransition();

  function handleTabChange(nextTab) {
    // startTransition tells React: keep showing current content
    // while the new tab's component loads, instead of showing fallback
    startTransition(() => {
      setTab(nextTab);
    });
  }

  return (
    <div>
      <div className="tabs">
        {['posts', 'comments', 'likes'].map((t) => (
          <button
            key={t}
            onClick={() => handleTabChange(t)}
            className={tab === t ? 'active' : ''}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Show a subtle indicator instead of replacing content */}
      <div style={{ opacity: isPending ? 0.6 : 1, transition: 'opacity 0.2s' }}>
        <Suspense fallback={<CommentsSkeleton />}>
          <TabContent tab={tab} />
        </Suspense>
      </div>
    </div>
  );
}

// Pattern 3: Error boundary + Suspense combination
class ErrorBoundary extends React.Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-panel">
          <h3>Something went wrong</h3>
          <p>{this.state.error.message}</p>
          <button onClick={() => this.setState({ error: null })}>
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function DataSection() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<CommentsSkeleton />}>
        <Comments />
      </Suspense>
    </ErrorBoundary>
  );
}`,
      explanation:
        'useTransition works with Suspense to keep showing the current content while new content loads, avoiding the jarring flash of a loading state. isPending lets you show a subtle loading indicator (like reduced opacity) instead of replacing the whole section with a skeleton. Combining Suspense with an ErrorBoundary handles both loading and error states. If the suspended component throws an error instead of a promise, the ErrorBoundary catches it and shows a fallback with recovery options.',
    },
    {
      type: 'tip',
      body: 'When using Suspense with route-based code splitting, place the Suspense boundary in your router layout component, not around each individual route. This way you get consistent loading behavior across all route transitions and can use useTransition with your router to avoid flashing the loading state on fast navigations.',
    },
    {
      type: 'warning',
      body: 'Suspense only works with data sources that integrate with it, such as React.lazy, the use() hook, or Suspense-enabled libraries like Relay and Next.js. You cannot simply wrap a component that fetches data with useEffect in a Suspense boundary and expect it to show a fallback. The data source must throw a promise during render for Suspense to catch it.',
    },
  ],
  quiz: [
    {
      id: 'suspense-q1',
      difficulty: 'basic',
      question: 'What happens when a component inside a Suspense boundary "suspends"?',
      options: [
        'The component crashes and shows an error',
        'React shows the fallback UI from the nearest Suspense boundary until the thrown promise resolves',
        'The entire application freezes until the data loads',
        'React skips rendering that component permanently',
      ],
      correctIndex: 1,
      explanation:
        'When a component throws a promise during render (suspends), React catches it at the nearest Suspense boundary. React unmounts the suspended subtree, shows the fallback prop, and waits for the promise to resolve. Once resolved, React re-renders the component with the now-available data.',
    },
    {
      id: 'suspense-q2',
      difficulty: 'intermediate',
      question: 'Why are nested Suspense boundaries useful?',
      options: [
        'They make the application load faster by parallelizing network requests',
        'They allow different sections of the page to show independent loading states, so one slow section does not hide the rest of the page',
        'They are required by React for any component that uses lazy loading',
        'They prevent error boundaries from catching errors',
      ],
      correctIndex: 1,
      explanation:
        'Without nested boundaries, a single Suspense at the top level replaces the entire page with one fallback. With nested boundaries, each section loads independently. The header can appear first, then the sidebar, then the feed, giving users a progressively loading experience. Fast-loading sections are never hidden by slow-loading ones.',
    },
    {
      id: 'suspense-q3',
      difficulty: 'advanced',
      question: 'What does useTransition do when combined with Suspense?',
      options: [
        'It adds CSS transition animations to the Suspense fallback',
        'It allows React to keep showing the current content while the new content loads, avoiding the fallback flash',
        'It delays the Suspense boundary from showing for a fixed number of milliseconds',
        'It converts synchronous renders into asynchronous ones',
      ],
      correctIndex: 1,
      explanation:
        'useTransition marks a state update as non-urgent. When the update causes a child to suspend, React keeps showing the current content (the old state) instead of immediately switching to the fallback. The isPending flag lets you show a subtle loading indicator. This creates smoother transitions, especially for tab switching and navigation.',
    },
    {
      id: 'suspense-q4',
      difficulty: 'advanced',
      question: 'Why does wrapping a useEffect-based data fetching component in Suspense NOT show a loading fallback?',
      options: [
        'useEffect runs after render, so the component never throws a promise during render for Suspense to catch',
        'Suspense only works with class components',
        'useEffect is not compatible with React 18',
        'You need to add a special "suspense: true" option to useEffect',
      ],
      correctIndex: 0,
      explanation:
        'Suspense works by catching promises thrown during the render phase. useEffect runs after the component has already rendered to the DOM. A component using useEffect renders normally (usually showing null or a loading state), then starts fetching in the effect. Since no promise is thrown during render, Suspense has nothing to catch. Suspense-compatible data fetching requires throwing the promise during render, which libraries like Relay, TanStack Query, and the React use() hook support.',
    },
  ],
};

export default topic;
