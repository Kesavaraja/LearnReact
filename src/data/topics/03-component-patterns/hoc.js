const topic = {
  id: 'hoc',
  title: 'Higher-Order Components (HOC)',
  section: 'component-patterns',
  sectionTitle: 'Component Patterns',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'A Higher-Order Component (HOC) is an advanced pattern in React for reusing component logic. It is a function that takes a component and returns a new component with additional props or behavior. HOCs are not part of the React API — they are a pattern that emerges from React\'s compositional nature. The convention is to name HOC functions with a "with" prefix, such as withAuth, withLoading, or withTheme.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic HOC Structure',
      code: `// A HOC is a function: Component => EnhancedComponent
function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    console.log('Rendering:', WrappedComponent.name, 'with props:', props);

    return <WrappedComponent {...props} />;
  };
}

// Usage
function MyButton({ label }) {
  return <button>{label}</button>;
}

const MyButtonWithLogging = withLogger(MyButton);

// In your app:
// <MyButtonWithLogging label="Click me" />
// Console: Rendering: MyButton with props: { label: "Click me" }`,
      explanation:
        'The HOC wraps the original component, passes through all props via the spread operator, and adds extra behavior (logging in this case). The original component remains unchanged.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Real-World HOC: withAuth (Protected Components)',
      code: `import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function withAuth(WrappedComponent) {
  return function ProtectedComponent(props) {
    const { user, isLoading } = useContext(AuthContext);

    if (isLoading) {
      return <div className="spinner">Loading...</div>;
    }

    if (!user) {
      return <Navigate to="/login" replace />;
    }

    // Pass the user as an additional prop
    return <WrappedComponent {...props} user={user} />;
  };
}

// Usage
function Dashboard({ user }) {
  return <h1>Welcome back, {user.name}!</h1>;
}

export default withAuth(Dashboard);
// If not logged in, automatically redirects to /login`,
      explanation:
        'withAuth checks authentication status and either renders the wrapped component with the user prop, shows a loading spinner, or redirects to the login page. This avoids repeating auth checks in every protected component.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Real-World HOC: withLoading (Data Fetching State)',
      code: `function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, error, ...rest }) {
    if (isLoading) {
      return (
        <div className="loading-container">
          <div className="spinner" />
          <p>Loading data...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="error-container">
          <p>Error: {error.message}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      );
    }

    return <WrappedComponent {...rest} />;
  };
}

// Usage
function UserList({ users }) {
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

const UserListWithLoading = withLoading(UserList);

// In parent component:
// <UserListWithLoading
//   isLoading={loading}
//   error={error}
//   users={data}
// />`,
      explanation:
        'This HOC separates loading/error UI from the data display component. The wrapped component only receives data props — it never needs to handle loading states itself.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Composing Multiple HOCs',
      code: `// Compose multiple HOCs together
const enhance = (Component) =>
  withAuth(withLoading(withLogger(Component)));

// Or use a compose utility (like lodash/fp or Redux compose)
function compose(...fns) {
  return (component) =>
    fns.reduceRight((acc, fn) => fn(acc), component);
}

const enhance = compose(withAuth, withLoading, withLogger);

// Usage
function AdminPanel({ user, data }) {
  return (
    <div>
      <h1>Admin: {user.name}</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default enhance(AdminPanel);`,
      explanation:
        'Multiple HOCs can be composed together. The compose utility applies them right-to-left, so the innermost HOC wraps the component first. This is the same compose pattern used in Redux.',
    },
    {
      type: 'warning',
      body: 'Do NOT use HOCs inside the render method or function body. Creating a HOC inside render causes the component to unmount and remount on every render, destroying state and causing performance issues. Always apply HOCs outside the component definition.',
    },
    {
      type: 'text',
      body: 'Pros of HOCs: reusable cross-cutting logic, separation of concerns, original component stays pure and testable. Cons: "wrapper hell" with deeply nested HOCs, prop name collisions (two HOCs injecting the same prop name), harder to trace where props come from, static methods and refs are not forwarded automatically. In modern React, custom hooks have largely replaced HOCs for sharing logic, but HOCs remain useful for wrapping components with UI concerns like layouts, error boundaries, or auth guards.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Forwarding Refs in HOCs',
      code: `import { forwardRef } from 'react';

function withTooltip(WrappedComponent) {
  function WithTooltip(props, ref) {
    return (
      <div className="tooltip-wrapper">
        <WrappedComponent {...props} ref={ref} />
        {props.tooltip && (
          <span className="tooltip-text">{props.tooltip}</span>
        )}
      </div>
    );
  }

  // Forward the ref so parent can access the inner component
  const ForwardedComponent = forwardRef(WithTooltip);
  ForwardedComponent.displayName =
    \`withTooltip(\${WrappedComponent.displayName || WrappedComponent.name || 'Component'})\`;

  return ForwardedComponent;
}`,
      explanation:
        'By default, refs are not passed through HOCs since ref is not a regular prop. Use forwardRef to forward refs to the wrapped component. Also set displayName for better debugging in React DevTools.',
    },
    {
      type: 'tip',
      body: 'In modern React, prefer custom hooks over HOCs for sharing stateful logic. Use HOCs when you need to wrap a component with additional JSX (layout wrappers, error boundaries, providers) rather than just sharing behavior. If you only need to share data or state logic, a custom hook is simpler and avoids wrapper hell.',
    },
  ],
  quiz: [
    {
      id: 'hoc-q1',
      difficulty: 'basic',
      question: 'What is a Higher-Order Component (HOC) in React?',
      options: [
        'A component that renders above other components in the DOM tree',
        'A function that takes a component and returns a new enhanced component',
        'A built-in React API for component inheritance',
        'A class component that extends another class component',
      ],
      correctIndex: 1,
      explanation:
        'A HOC is a function that takes a component as an argument and returns a new component with additional props or behavior. It is a pattern, not a React API. The naming convention uses the "with" prefix (withAuth, withLoading).',
    },
    {
      id: 'hoc-q2',
      difficulty: 'intermediate',
      question:
        'Why should you never create a HOC inside a component\'s render method or function body?',
      options: [
        'It causes a syntax error in JSX',
        'HOCs can only be defined in separate files',
        'It causes the wrapped component to unmount and remount on every render, destroying state',
        'React DevTools cannot detect HOCs created inside render',
      ],
      correctIndex: 2,
      explanation:
        'Creating a HOC inside render generates a new component type each render cycle. React sees a different component type and unmounts the old one, remounts a new one, losing all state and causing unnecessary DOM updates.',
    },
    {
      id: 'hoc-q3',
      difficulty: 'intermediate',
      question:
        'What is a common drawback of using multiple HOCs on a single component?',
      options: [
        'HOCs cannot be composed together',
        'Prop name collisions and difficulty tracing where props originate',
        'Each HOC adds a 100ms rendering delay',
        'React limits components to a maximum of 3 HOC wrappers',
      ],
      correctIndex: 1,
      explanation:
        'When multiple HOCs inject props, two HOCs might use the same prop name, causing one to overwrite the other. It also becomes difficult to trace which HOC provides which prop, making debugging harder. This is often called "wrapper hell".',
    },
    {
      id: 'hoc-q4',
      difficulty: 'advanced',
      question:
        'How do you properly forward a ref through a Higher-Order Component?',
      options: [
        'Pass ref as a prop named innerRef instead',
        'Use React.forwardRef to wrap the HOC\'s returned component',
        'Refs are automatically forwarded through HOCs — no extra work needed',
        'Use useImperativeHandle inside the HOC',
      ],
      correctIndex: 1,
      explanation:
        'Since ref is not a regular prop and is handled specially by React, it is not passed through with {...props}. You must use React.forwardRef to create a component that explicitly forwards the ref to the wrapped component.',
    },
  ],
};

export default topic;
