const topic = {
  id: 'props',
  title: 'Props',
  section: 'fundamentals',
  sectionTitle: 'React Fundamentals',
  difficulty: 'beginner',
  estimatedMinutes: 28,
  content: [
    {
      type: 'text',
      body: 'Props (short for "properties") are the mechanism for passing data from a parent component to a child component. They are read-only — a component must never modify the props it receives. Think of props as the arguments you pass to a function: the parent decides what values to send, and the child uses them to render its output.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Passing and Receiving Props',
      code: `// Parent passes props as attributes
function App() {
  return (
    <UserProfile
      name="Alice Johnson"
      age={28}
      isAdmin={true}
      hobbies={['reading', 'hiking', 'coding']}
      address={{ city: 'Portland', state: 'OR' }}
    />
  );
}

// Child receives props as a single object parameter
function UserProfile(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Role: {props.isAdmin ? 'Administrator' : 'User'}</p>
      <p>City: {props.address.city}</p>
      <ul>
        {props.hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'Props can be any JavaScript value: strings, numbers, booleans, arrays, objects, functions, and even other React elements. String props use quotes, while all other types use curly braces. The child receives all props as a single object.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Destructuring Props',
      code: `// Destructuring in the parameter list (most common)
function UserProfile({ name, age, isAdmin, hobbies }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Role: {isAdmin ? 'Administrator' : 'User'}</p>
    </div>
  );
}

// Destructuring with renaming
function Alert({ type: alertType, message: alertMessage }) {
  return (
    <div className={\`alert alert-\${alertType}\`}>
      {alertMessage}
    </div>
  );
}

// Destructuring with rest operator
function Button({ children, className, ...restProps }) {
  return (
    <button className={\`btn \${className}\`} {...restProps}>
      {children}
    </button>
  );
}

// Usage: all extra props (onClick, disabled, etc.) are spread onto <button>
function App() {
  return (
    <Button className="primary" onClick={() => alert('Clicked')} disabled={false}>
      Click Me
    </Button>
  );
}`,
      explanation:
        'Destructuring props in the function parameter makes the code cleaner and immediately shows which props the component expects. The rest operator (...restProps) collects all remaining props into an object, which is useful for wrapper components that forward unknown props to a child element.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Default Props',
      code: `// Method 1: Default values in destructuring (recommended)
function Avatar({ src, alt = 'User avatar', size = 48 }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={{ borderRadius: '50%' }}
    />
  );
}

// Usage — size and alt will use defaults
function App() {
  return <Avatar src="/alice.jpg" />;
}

// Method 2: defaultProps (legacy, works with class and function components)
function Badge({ label, color }) {
  return <span style={{ backgroundColor: color }}>{label}</span>;
}
Badge.defaultProps = {
  color: '#007bff',
  label: 'Default',
};`,
      explanation:
        'Default parameter values in destructuring are the modern, preferred approach. The legacy defaultProps static property still works but is being deprecated for function components. Always prefer JavaScript default parameters.',
    },
    {
      type: 'text',
      body: 'The children prop is a special prop that contains whatever JSX you place between the opening and closing tags of a component. It enables the powerful "composition" pattern where components act as containers for arbitrary content.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'The children Prop',
      code: `// Layout component using children
function PageLayout({ children }) {
  return (
    <div className="page">
      <header>My App</header>
      <main>{children}</main>
      <footer>Copyright 2025</footer>
    </div>
  );
}

// Wrapper with multiple "slots" using named props + children
function Dialog({ title, footer, children }) {
  return (
    <div className="dialog">
      <div className="dialog-header">
        <h2>{title}</h2>
      </div>
      <div className="dialog-body">{children}</div>
      {footer && <div className="dialog-footer">{footer}</div>}
    </div>
  );
}

// Usage
function App() {
  return (
    <PageLayout>
      <Dialog
        title="Confirm Action"
        footer={<button>OK</button>}
      >
        <p>Are you sure you want to delete this item?</p>
        <p>This action cannot be undone.</p>
      </Dialog>
    </PageLayout>
  );
}`,
      explanation:
        'The children prop contains the <p> tags written between <Dialog> and </Dialog>. The footer prop demonstrates that you can pass JSX as a regular named prop too — this "slots" pattern is useful when a component needs multiple insertable sections.',
    },
    {
      type: 'warning',
      body: 'Prop drilling is when you pass props through many intermediate components that do not use them, just to get data to a deeply nested child. While not always bad, excessive prop drilling makes code harder to maintain. Solutions include React Context, composition patterns, or state management libraries.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Prop Drilling Problem and Solution',
      code: `// PROBLEM: Prop drilling through 3 levels
function App() {
  const [user, setUser] = useState({ name: 'Alice', theme: 'dark' });

  return <Dashboard user={user} />;
}

function Dashboard({ user }) {
  // Dashboard doesn't use 'user' — just passes it along
  return (
    <div>
      <h1>Dashboard</h1>
      <Sidebar user={user} />
    </div>
  );
}

function Sidebar({ user }) {
  // Sidebar doesn't use 'user' either — just passes it again
  return <UserMenu user={user} />;
}

function UserMenu({ user }) {
  // Only UserMenu actually needs the data
  return <span>Welcome, {user.name}</span>;
}

// SOLUTION: Composition (move the component up)
function App() {
  const [user, setUser] = useState({ name: 'Alice', theme: 'dark' });

  // Create the deeply-nested element at the top level
  const userMenu = <UserMenu user={user} />;

  return <Dashboard userMenu={userMenu} />;
}

function Dashboard({ userMenu }) {
  return (
    <div>
      <h1>Dashboard</h1>
      <Sidebar userMenu={userMenu} />
    </div>
  );
}

function Sidebar({ userMenu }) {
  return <nav>{userMenu}</nav>;
}

function UserMenu({ user }) {
  return <span>Welcome, {user.name}</span>;
}`,
      explanation:
        'In the composition solution, the App creates the UserMenu element directly (where user is available) and passes the rendered element down. Dashboard and Sidebar no longer need to know about user at all — they just render whatever element they receive. This eliminates the drilling.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'PropTypes for Runtime Type Checking',
      code: `import PropTypes from 'prop-types';

function ProductCard({ name, price, inStock, tags, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>\${price.toFixed(2)}</p>
      <p>{inStock ? 'In Stock' : 'Out of Stock'}</p>
      <div>{tags.join(', ')}</div>
      <button onClick={onAddToCart} disabled={!inStock}>
        Add to Cart
      </button>
    </div>
  );
}

ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  inStock: PropTypes.bool,
  tags: PropTypes.arrayOf(PropTypes.string),
  onAddToCart: PropTypes.func.isRequired,
};

ProductCard.defaultProps = {
  inStock: true,
  tags: [],
};`,
      explanation:
        'PropTypes provide runtime type-checking in development mode. They log warnings in the console when props of the wrong type are passed. While useful, many teams prefer TypeScript for compile-time type safety instead. PropTypes are only checked in development and stripped in production builds.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Spread Props Pattern',
      code: `// Forwarding all props to an underlying element
function CustomInput({ label, error, ...inputProps }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        className={\`input \${error ? 'input-error' : ''}\`}
        {...inputProps}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

// Usage: type, placeholder, onChange, value all go to <input>
function LoginForm() {
  const [email, setEmail] = useState('');

  return (
    <form>
      <CustomInput
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={email && !email.includes('@') ? 'Invalid email' : ''}
        autoComplete="email"
      />
    </form>
  );
}`,
      explanation:
        'The spread operator (...inputProps) forwards all props not explicitly destructured to the underlying <input> element. This pattern is essential for building reusable form components and design system primitives that need to support all native HTML attributes.',
    },
    {
      type: 'tip',
      body: 'Props are immutable. Never mutate a prop directly (e.g., props.items.push(newItem)). If a child needs to change data, the parent should pass a callback function as a prop (e.g., onAddItem) and the child calls that function. The parent then updates its own state, causing a re-render with new props.',
    },
  ],
  quiz: [
    {
      id: 'props-q1',
      difficulty: 'basic',
      question: 'Which statement about React props is true?',
      options: [
        'Props can be modified by the child component that receives them',
        'Props can only be strings and numbers',
        'Props are read-only and flow from parent to child',
        'Props are the same as state and can be used interchangeably',
      ],
      correctIndex: 2,
      explanation:
        'Props are read-only. A component must never modify its own props. Data flows in one direction — from parent to child. Props can be any JavaScript value including functions, objects, arrays, and even React elements.',
    },
    {
      id: 'props-q2',
      difficulty: 'basic',
      question:
        'What is the children prop in React?',
      options: [
        'A prop that lists all child components in the component tree',
        'A special prop containing the JSX placed between a component\'s opening and closing tags',
        'A method to access child DOM elements',
        'A prop that is only available in class components',
      ],
      correctIndex: 1,
      explanation:
        'The children prop is a special prop automatically provided by React. It contains whatever content is placed between <Component> and </Component> tags. This enables the composition pattern where components can wrap arbitrary content.',
    },
    {
      id: 'props-q3',
      difficulty: 'intermediate',
      question:
        'What is prop drilling and why is it a concern?',
      options: [
        'A performance optimization that drills through the virtual DOM',
        'Passing props through intermediate components that do not use them, making code harder to maintain',
        'A technique to deeply clone props for immutability',
        'A React DevTools feature for inspecting nested props',
      ],
      correctIndex: 1,
      explanation:
        'Prop drilling occurs when props must be passed through multiple component layers to reach a deeply nested component. The intermediate components act as pass-throughs. This creates tight coupling and makes refactoring difficult. Solutions include React Context, component composition, or state management libraries.',
    },
    {
      id: 'props-q4',
      difficulty: 'advanced',
      question:
        'Given: <Button {...props} className="override" />, if props contains { className: "original", onClick: fn }, what className does the <button> receive?',
      options: [
        '"original" because spread props take precedence',
        '"override" because explicitly written props after the spread take precedence',
        '"original override" because React merges className values',
        'An error because className is defined twice',
      ],
      correctIndex: 1,
      explanation:
        'In JSX (and in JavaScript object spreading), when the same key appears multiple times, the last one wins. Since className="override" appears after {...props}, it overwrites the className from the spread. If you wrote {...props} last, the spread value would win instead. React does NOT automatically merge classNames — you must do that manually if needed.',
    },
  ],
};

export default topic;
