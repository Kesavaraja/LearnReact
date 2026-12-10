const topic = {
  id: 'components',
  title: 'Components',
  section: 'fundamentals',
  sectionTitle: 'React Fundamentals',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Components are the building blocks of any React application. A component is a self-contained, reusable piece of UI that accepts inputs (called props) and returns React elements describing what should appear on screen. Think of components like JavaScript functions — they take input and return output, but instead of returning a number or string, they return a piece of UI.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Functional Component (Modern Standard)',
      code: `// A functional component is just a JavaScript function
// that returns JSX
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Arrow function syntax (equally valid)
const WelcomeArrow = ({ name }) => {
  return <h1>Hello, {name}!</h1>;
};

// Usage
function App() {
  return (
    <div>
      <Welcome name="Alice" />
      <WelcomeArrow name="Bob" />
    </div>
  );
}`,
      explanation:
        'Functional components are plain JavaScript functions that accept a props object and return JSX. They are the standard way to write components in modern React. The function name must start with an uppercase letter so React can distinguish components from regular HTML elements.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Class Component (Legacy Pattern)',
      code: `import { Component } from 'react';

class Welcome extends Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}

// Class component with state and lifecycle
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log('Counter mounted');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Count changed to:', this.state.count);
    }
  }

  componentWillUnmount() {
    console.log('Counter will unmount');
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+1</button>
      </div>
    );
  }
}`,
      explanation:
        'Class components extend React.Component and must implement a render() method. They use this.props and this.state for data, and lifecycle methods like componentDidMount for side effects. While still supported, the React team recommends functional components with Hooks for all new code.',
    },
    {
      type: 'warning',
      body: 'Class components are considered legacy. The React team recommends writing all new components as functions using Hooks. You should still understand class components because many codebases and interview questions reference them, but do not start new projects with class components.',
    },
    {
      type: 'text',
      body: 'Component composition is the practice of building complex UIs by combining simpler components together. Rather than creating one massive component, you break the UI into small, focused pieces that each handle one responsibility. This is one of the most powerful patterns in React.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Component Composition',
      code: `// Small, focused components
function Avatar({ src, alt, size = 48 }) {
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

function UserInfo({ name, role }) {
  return (
    <div>
      <strong>{name}</strong>
      <p style={{ color: '#666', margin: 0 }}>{role}</p>
    </div>
  );
}

// Composed together into a larger component
function UserCard({ user }) {
  return (
    <div style={{ display: 'flex', gap: '12px', padding: '16px' }}>
      <Avatar src={user.avatarUrl} alt={user.name} />
      <UserInfo name={user.name} role={user.role} />
    </div>
  );
}

// Used in a list
function TeamPage({ members }) {
  return (
    <section>
      <h2>Our Team</h2>
      {members.map((member) => (
        <UserCard key={member.id} user={member} />
      ))}
    </section>
  );
}`,
      explanation:
        'Each component has a single responsibility: Avatar handles the image, UserInfo handles the text, UserCard combines them, and TeamPage renders the list. This makes each piece easy to test, reuse, and modify independently.',
    },
    {
      type: 'text',
      body: 'A pure component is one that always returns the same output for the same input and has no side effects. Pure components are predictable and easy to test. In React, you should strive to keep your components as pure as possible — meaning the render output depends only on props and state, not on external mutable variables.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Pure vs Impure Components',
      code: `// PURE component: same input always produces same output
function PriceTag({ amount, currency }) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);

  return <span className="price">{formatted}</span>;
}

// IMPURE component: relies on external mutable state
let renderCount = 0;

function ImpureCounter({ label }) {
  // Side effect during render — DO NOT do this
  renderCount += 1;
  return (
    <p>
      {label} (rendered {renderCount} times)
    </p>
  );
}

// FIXED: use state or refs for tracking render counts
import { useRef } from 'react';

function PureCounter({ label }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <p>
      {label} (rendered {renderCount.current} times)
    </p>
  );
}`,
      explanation:
        'Pure components produce no side effects during rendering. They do not modify variables outside their scope, mutate props, or make network requests during render. Side effects belong in event handlers or useEffect, not in the render path.',
    },
    {
      type: 'tip',
      body: 'A good rule of thumb for when to split a component: if a component does more than one thing, or if a piece of JSX is reused in multiple places, extract it into its own component. Also split when a component file exceeds ~150 lines — it is likely doing too much.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'When to Split Components',
      code: `// BEFORE: One large component doing too much
function ProductPage({ product }) {
  return (
    <div>
      <div className="gallery">
        {product.images.map((img) => (
          <img key={img.id} src={img.url} alt={img.alt} />
        ))}
      </div>
      <div className="details">
        <h1>{product.name}</h1>
        <p className="price">\${product.price}</p>
        <p>{product.description}</p>
        <div className="reviews">
          <h3>Reviews ({product.reviews.length})</h3>
          {product.reviews.map((review) => (
            <div key={review.id}>
              <strong>{review.author}</strong>
              <p>{review.text}</p>
              <span>{'★'.repeat(review.rating)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// AFTER: Split into focused components
function ImageGallery({ images }) {
  return (
    <div className="gallery">
      {images.map((img) => (
        <img key={img.id} src={img.url} alt={img.alt} />
      ))}
    </div>
  );
}

function ReviewCard({ author, text, rating }) {
  return (
    <div className="review-card">
      <strong>{author}</strong>
      <p>{text}</p>
      <span>{'★'.repeat(rating)}</span>
    </div>
  );
}

function ReviewList({ reviews }) {
  return (
    <div className="reviews">
      <h3>Reviews ({reviews.length})</h3>
      {reviews.map((review) => (
        <ReviewCard key={review.id} {...review} />
      ))}
    </div>
  );
}

function ProductPage({ product }) {
  return (
    <div>
      <ImageGallery images={product.images} />
      <div className="details">
        <h1>{product.name}</h1>
        <p className="price">\${product.price}</p>
        <p>{product.description}</p>
        <ReviewList reviews={product.reviews} />
      </div>
    </div>
  );
}`,
      explanation:
        'After splitting, each component is small, focused, and reusable. ImageGallery, ReviewCard, and ReviewList can each be tested independently and reused elsewhere in the application. ProductPage becomes a clean orchestrator.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'The children Pattern (Containment)',
      code: `// A layout component that wraps any content
function Card({ title, children }) {
  return (
    <div className="card">
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-body">{children}</div>
    </div>
  );
}

// A modal component using containment
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}

// Usage: any content can go inside
function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <Card title="User Profile">
        <p>Name: Alice</p>
        <p>Email: alice@example.com</p>
      </Card>

      <button onClick={() => setShowModal(true)}>Open Modal</button>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>Confirmation</h2>
        <p>Are you sure you want to proceed?</p>
      </Modal>
    </div>
  );
}`,
      explanation:
        'The children prop lets you pass JSX as content between the opening and closing tags of a component. This containment pattern is ideal for layout components (Card, Modal, Sidebar) that provide structure without knowing their content ahead of time.',
    },
  ],
  quiz: [
    {
      id: 'components-q1',
      difficulty: 'basic',
      question:
        'What is the primary difference between functional and class components in React?',
      options: [
        'Functional components cannot use state or lifecycle features',
        'Functional components are plain functions that return JSX; class components extend React.Component and use a render() method',
        'Class components are faster than functional components',
        'Functional components cannot accept props',
      ],
      correctIndex: 1,
      explanation:
        'Functional components are JavaScript functions that return JSX, while class components are ES6 classes that extend React.Component and must implement a render() method. Since the introduction of Hooks in React 16.8, functional components can do everything class components can.',
    },
    {
      id: 'components-q2',
      difficulty: 'basic',
      question: 'Why must React component names start with an uppercase letter?',
      options: [
        'It is a JavaScript language requirement for all functions',
        'Uppercase names run faster in the virtual DOM',
        'React uses the casing to distinguish custom components from built-in HTML elements',
        'Lowercase component names cause a compile error in Babel',
      ],
      correctIndex: 2,
      explanation:
        'When JSX is compiled, elements starting with a lowercase letter are treated as HTML tags (div, span, etc.), while elements starting with an uppercase letter are treated as custom React components. Writing <greeting /> would try to render an HTML element called "greeting" instead of your component.',
    },
    {
      id: 'components-q3',
      difficulty: 'intermediate',
      question: 'What does it mean for a React component to be "pure"?',
      options: [
        'It does not use any external libraries',
        'It uses only functional syntax, never classes',
        'It always returns the same output for the same props and state, with no side effects during render',
        'It does not contain any child components',
      ],
      correctIndex: 2,
      explanation:
        'A pure component is deterministic: given the same props and state, it always produces the same JSX output. It does not modify external variables, make API calls, or produce other side effects during the render phase. This makes components predictable and easier to optimize.',
    },
    {
      id: 'components-q4',
      difficulty: 'advanced',
      question:
        'In a class component, why is it important to call super(props) in the constructor?',
      options: [
        'It is required syntax in JavaScript — omitting it would throw a ReferenceError when accessing "this"',
        'It registers the component with the React reconciler',
        'It enables JSX compilation for the component',
        'It is optional and only needed for performance optimization',
      ],
      correctIndex: 0,
      explanation:
        'In JavaScript, a derived class must call super() before using "this" in the constructor — otherwise a ReferenceError is thrown. Passing props to super(props) ensures that this.props is available inside the constructor. If you omit props, this.props will be undefined within the constructor (though it will work in render and other methods because React assigns props after construction).',
    },
  ],
};

export default topic;
