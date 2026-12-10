const topic = {
  id: 'error-boundaries',
  title: 'Error Boundaries',
  section: 'error-handling',
  sectionTitle: 'Error Handling',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'In React, a JavaScript error inside a component can break the entire application and leave users staring at a blank screen. Error Boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI instead of crashing the whole app. They work like a JavaScript catch block but specifically for React component trees.',
    },
    {
      type: 'text',
      body: 'Error boundaries must be class components because they rely on two lifecycle methods that have no hook equivalents: static getDerivedStateFromError() and componentDidCatch(). getDerivedStateFromError is called during the render phase and lets you update state so the next render shows a fallback UI. componentDidCatch is called during the commit phase and is used for side effects like logging the error to a reporting service.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Building a Class-Based Error Boundary',
      code: `import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  // Called during render phase — update state to show fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // Called during commit phase — use for logging/side effects
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error);
    console.error('Component stack:', errorInfo.componentStack);

    // Send to your error reporting service
    // logErrorToService(error, errorInfo);

    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      // Render fallback UI
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Something went wrong</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false })}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;`,
      explanation:
        'getDerivedStateFromError receives the thrown error and returns an object to merge into state. componentDidCatch receives both the error and an errorInfo object containing the component stack trace. Together they let you show a fallback and log the problem.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using Error Boundaries in Your App',
      code: `import ErrorBoundary from './ErrorBoundary';
import Dashboard from './Dashboard';
import Sidebar from './Sidebar';
import Header from './Header';

function App() {
  return (
    <div className="app">
      {/* Top-level boundary catches anything */}
      <ErrorBoundary>
        <Header />
      </ErrorBoundary>

      <div className="main-layout">
        {/* Separate boundary so sidebar crash doesn't kill content */}
        <ErrorBoundary>
          <Sidebar />
        </ErrorBoundary>

        {/* Dashboard has its own boundary */}
        <ErrorBoundary>
          <Dashboard />
        </ErrorBoundary>
      </div>
    </div>
  );
}`,
      explanation:
        'Place error boundaries strategically. Wrapping individual sections means a crash in the Sidebar will not take down the Dashboard. The granularity depends on how isolated you want failures to be.',
    },
    {
      type: 'warning',
      body: 'Error boundaries do NOT catch errors in: event handlers (use regular try/catch), asynchronous code (setTimeout, promises, async/await), server-side rendering, or errors thrown in the error boundary itself. For event handler errors, wrap the handler logic in a try/catch block.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Handling Errors in Event Handlers',
      code: `function DeleteButton({ onDelete, itemId }) {
  const [error, setError] = useState(null);

  const handleClick = async () => {
    try {
      await onDelete(itemId);
    } catch (err) {
      // Error boundaries won't catch this — handle it locally
      setError(err.message);
    }
  };

  if (error) {
    return <p className="error">Failed to delete: {error}</p>;
  }

  return <button onClick={handleClick}>Delete</button>;
}`,
      explanation:
        'Since error boundaries only catch errors during rendering, lifecycle methods, and constructors, you need regular try/catch for event handlers and async operations. Store the error in state to render an error message.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Reusable Error Boundary with Custom Fallback',
      code: `class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      // Allow custom fallback via render prop
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          resetError: this.resetError,
        });
      }
      return <p>Something went wrong.</p>;
    }
    return this.props.children;
  }
}

// Usage with custom fallback
function App() {
  return (
    <ErrorBoundary
      fallback={({ error, resetError }) => (
        <div className="error-card">
          <h3>Oops!</h3>
          <p>{error.message}</p>
          <button onClick={resetError}>Retry</button>
        </div>
      )}
      onError={(error, info) => {
        analytics.track('component_error', {
          message: error.message,
          stack: info.componentStack,
        });
      }}
    >
      <WidgetPanel />
    </ErrorBoundary>
  );
}`,
      explanation:
        'A reusable error boundary accepts a fallback render prop that receives the error and a reset function. This lets every usage customize its own fallback UI without creating new boundary classes.',
    },
    {
      type: 'text',
      body: 'The react-error-boundary package provides a ready-made ErrorBoundary component with built-in features like fallback render props, reset keys, and an onReset callback. It eliminates the need to write class components and integrates smoothly with functional React codebases.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using react-error-boundary Package',
      code: `// npm install react-error-boundary
import { ErrorBoundary, useErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" className="error-fallback">
      <h3>Something went wrong</h3>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset app state when user clicks "Try again"
        queryClient.clear();
      }}
      resetKeys={[userId]}  // Auto-reset when userId changes
    >
      <UserDashboard />
    </ErrorBoundary>
  );
}

// Programmatically trigger the nearest error boundary
function DataLoader() {
  const { showBoundary } = useErrorBoundary();

  useEffect(() => {
    fetchData()
      .then(setData)
      .catch((error) => {
        // This pushes the error to the nearest ErrorBoundary
        showBoundary(error);
      });
  }, []);

  return <div>Loading...</div>;
}`,
      explanation:
        'react-error-boundary provides FallbackComponent, onReset, and resetKeys props. The useErrorBoundary hook lets functional components programmatically trigger the boundary, bridging the gap for async errors that class-based boundaries cannot catch on their own.',
    },
    {
      type: 'tip',
      body: 'Use resetKeys on ErrorBoundary to automatically clear the error state when important props change (like route params or user IDs). This prevents stale error screens when the user navigates away and back.',
    },
  ],
  quiz: [
    {
      id: 'eb-q1',
      difficulty: 'basic',
      question:
        'Which two lifecycle methods must a class component implement to function as an error boundary?',
      options: [
        'static getDerivedStateFromError and componentDidCatch',
        'componentDidMount and componentWillUnmount',
        'shouldComponentUpdate and getSnapshotBeforeUpdate',
        'constructor and render',
      ],
      correctIndex: 0,
      explanation:
        'getDerivedStateFromError updates state to render a fallback UI, and componentDidCatch handles side effects like logging. Both are required for a complete error boundary.',
    },
    {
      id: 'eb-q2',
      difficulty: 'intermediate',
      question: 'Which of the following errors will NOT be caught by an error boundary?',
      options: [
        'An error thrown during rendering of a child component',
        'An error in an async event handler inside a child component',
        'An error thrown in a child class component constructor',
        'An error in getDerivedStateFromProps of a child component',
      ],
      correctIndex: 1,
      explanation:
        'Error boundaries only catch errors during rendering, lifecycle methods, and constructors. Asynchronous code like event handlers, setTimeout, and promises are not caught — use try/catch for those.',
    },
    {
      id: 'eb-q3',
      difficulty: 'intermediate',
      question:
        'What is the purpose of the resetKeys prop in the react-error-boundary package?',
      options: [
        'It defines which keyboard shortcuts reset the error state',
        'It specifies prop values that, when changed, automatically clear the error and re-render children',
        'It sets the keys used to encrypt error logs',
        'It lists the React keys of child components that should be re-mounted',
      ],
      correctIndex: 1,
      explanation:
        'resetKeys accepts an array of values. When any value in the array changes between renders, the error boundary automatically resets its error state and attempts to render the children again.',
    },
    {
      id: 'eb-q4',
      difficulty: 'advanced',
      question:
        'In a production app, where should you strategically place error boundaries?',
      options: [
        'Only at the very top of the app, wrapping everything in one boundary',
        'Around every single component for maximum granularity',
        'Around independent UI sections so a failure in one area does not crash others',
        'Error boundaries are unnecessary if you use TypeScript',
      ],
      correctIndex: 2,
      explanation:
        'The best practice is to place error boundaries around logically independent sections (sidebar, main content, widgets). A single top-level boundary provides no isolation. Wrapping every component adds unnecessary overhead. TypeScript prevents type errors but not runtime exceptions.',
    },
  ],
};

export default topic;
