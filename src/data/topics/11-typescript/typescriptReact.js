const topic = {
  id: 'typescript-react',
  title: 'TypeScript with React',
  section: 'typescript',
  sectionTitle: 'TypeScript',
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  content: [
    {
      type: 'text',
      body: 'TypeScript adds static type checking to your React code, catching bugs at compile time instead of runtime. It provides autocompletion, better refactoring support, and self-documenting code. In a Vite project, TypeScript works out of the box — Vite handles the transpilation and your editor handles the type checking. This topic covers the most important patterns for typing React components, hooks, events, and context.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Setting Up TypeScript in a Vite React Project',
      code: `# Option 1: Start a new project with TypeScript
npm create vite@latest my-app -- --template react-ts

# Option 2: Add TypeScript to an existing project
npm install -D typescript @types/react @types/react-dom

# Rename files: .jsx -> .tsx, .js -> .ts
# Create tsconfig.json (Vite template provides a good default)`,
      explanation:
        'The react-ts template scaffolds a fully configured TypeScript project. @types/react and @types/react-dom provide type definitions for the React library. Vite does not type-check your code during development (for speed) — your editor and tsc --noEmit handle that.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Typing Props with interface and type',
      code: `// Using an interface (preferred for component props)
interface UserCardProps {
  name: string;
  email: string;
  age?: number;            // optional prop
  role: 'admin' | 'user';  // union type
  onEdit: () => void;       // callback with no arguments
}

function UserCard({ name, email, age, role, onEdit }: UserCardProps) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{email}</p>
      {age && <p>Age: {age}</p>}
      <span className={\`badge badge-\${role}\`}>{role}</span>
      <button onClick={onEdit}>Edit</button>
    </div>
  );
}

// Using a type alias — functionally equivalent for props
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick: () => void;
};

function Button({ variant, size = 'md', children, onClick }: ButtonProps) {
  return (
    <button className={\`btn btn-\${variant} btn-\${size}\`} onClick={onClick}>
      {children}
    </button>
  );
}

// Props with children — React.PropsWithChildren shortcut
type LayoutProps = React.PropsWithChildren<{
  title: string;
}>;

function Layout({ title, children }: LayoutProps) {
  return (
    <div>
      <h1>{title}</h1>
      <main>{children}</main>
    </div>
  );
}`,
      explanation:
        'interface and type are interchangeable for defining props. interface is slightly preferred because it gives clearer error messages and supports declaration merging. Use React.ReactNode for the children type — it covers strings, numbers, JSX, arrays, null, and undefined.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Typing Hooks — useState, useRef, useReducer',
      code: `import { useState, useRef, useReducer } from 'react';

// useState — TypeScript infers from initial value
const [count, setCount] = useState(0);         // inferred as number
const [name, setName] = useState('');           // inferred as string

// useState — explicit generic when initial value is not enough
const [user, setUser] = useState<User | null>(null);

interface User {
  id: number;
  name: string;
  email: string;
}

// useRef — type the element or value
const inputRef = useRef<HTMLInputElement>(null);   // DOM element ref
const timerRef = useRef<number | null>(null);       // mutable value ref

function SearchBar() {
  const inputRef = useRef<HTMLInputElement>(null);

  function focusInput() {
    inputRef.current?.focus();  // ?. because ref could be null initially
  }

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}

// useReducer — type the state and actions
interface TodoState {
  todos: { id: number; text: string; done: boolean }[];
  filter: 'all' | 'active' | 'done';
}

type TodoAction =
  | { type: 'ADD'; text: string }
  | { type: 'TOGGLE'; id: number }
  | { type: 'SET_FILTER'; filter: TodoState['filter'] };

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.text, done: false }],
      };
    case 'TOGGLE':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id ? { ...t, done: !t.done } : t
        ),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.filter };
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: [],
    filter: 'all',
  });

  // dispatch({ type: 'ADD', text: 'Learn TS' })      ✓ correct
  // dispatch({ type: 'ADD' })                          ✗ error: missing text
  // dispatch({ type: 'UNKNOWN' })                      ✗ error: invalid type
}`,
      explanation:
        'TypeScript infers the type of useState from the initial value. When the initial value does not cover all possible types (like null for an object that loads later), use the generic: useState<User | null>(null). useRef takes the element type as a generic (HTMLInputElement, HTMLDivElement, etc.). useReducer benefits the most from TypeScript — discriminated union types for actions ensure every dispatch call is valid.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Typing Events',
      code: `import { useState } from 'react';

function Form() {
  const [form, setForm] = useState({ name: '', email: '' });

  // Input change event
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Form submit event
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('Submitted:', form);
  }

  // Button click event
  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    console.log('Clicked at:', e.clientX, e.clientY);
  }

  // Select change event
  function handleSelect(e: React.ChangeEvent<HTMLSelectElement>) {
    console.log('Selected:', e.target.value);
  }

  // Keyboard event
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      console.log('Enter pressed');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <input name="email" value={form.email} onChange={handleChange} />
      <select onChange={handleSelect}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <button type="button" onClick={handleClick}>Click Me</button>
      <button type="submit">Submit</button>
    </form>
  );
}`,
      explanation:
        'React provides typed event objects. The generic parameter matches the HTML element: ChangeEvent<HTMLInputElement> for inputs, MouseEvent<HTMLButtonElement> for button clicks. The most common events are ChangeEvent, FormEvent, MouseEvent, KeyboardEvent, and FocusEvent. Hover over the event handler in your editor to discover the correct type if unsure.',
    },
    {
      type: 'tip',
      body: 'Not sure which event type to use? Write the inline handler first: onChange={(e) => { }}. Then hover over e in your editor — TypeScript will show the exact type. Copy that type into your separate handler function.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Generic Components',
      code: `// A reusable List component that works with any item type
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// Usage — TypeScript infers T from the items array
interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: 'Keyboard', price: 79 },
  { id: 2, name: 'Mouse', price: 29 },
];

function ProductPage() {
  return (
    <List
      items={products}
      keyExtractor={(p) => p.id}
      renderItem={(p) => (
        <span>{p.name} — \${p.price}</span>  // p is typed as Product
      )}
    />
  );
}

// A generic Select component
interface SelectOption<V> {
  value: V;
  label: string;
}

interface GenericSelectProps<V> {
  options: SelectOption<V>[];
  selected: V;
  onChange: (value: V) => void;
}

function GenericSelect<V extends string | number>({
  options,
  selected,
  onChange,
}: GenericSelectProps<V>) {
  return (
    <select
      value={selected as string}
      onChange={(e) => onChange(e.target.value as V)}
    >
      {options.map((opt) => (
        <option key={String(opt.value)} value={String(opt.value)}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}`,
      explanation:
        'Generic components use a type parameter <T> to make the component reusable with different data shapes while preserving type safety. The caller does not need to specify T explicitly — TypeScript infers it from the items array. This pattern is common for lists, tables, selects, and any component that works with user-defined data types.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Utility Types — Partial, Pick, Omit, Record',
      code: `interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

// Partial<T> — all properties become optional
// Great for update functions where you only change some fields
type UserUpdate = Partial<User>;
// { id?: number; name?: string; email?: string; role?: ... }

function updateUser(id: number, updates: Partial<User>) {
  // updates could be { name: 'New Name' } or { email: 'new@mail.com', role: 'admin' }
}

// Pick<T, Keys> — select only certain properties
type UserPreview = Pick<User, 'id' | 'name' | 'role'>;
// { id: number; name: string; role: 'admin' | 'user' }

function UserBadge({ id, name, role }: UserPreview) {
  return <span>{name} ({role})</span>;
}

// Omit<T, Keys> — exclude certain properties
type CreateUserInput = Omit<User, 'id' | 'createdAt'>;
// { name: string; email: string; role: 'admin' | 'user' }

function createUser(input: CreateUserInput) {
  // id and createdAt are generated server-side
}

// Record<Keys, Value> — create an object type with specific keys
type RolePermissions = Record<'admin' | 'user' | 'guest', string[]>;
const permissions: RolePermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read'],
};

// Combining utility types
type EditableUserFields = Partial<Pick<User, 'name' | 'email' | 'role'>>;`,
      explanation:
        'TypeScript utility types transform existing types without rewriting them. Partial makes all properties optional (useful for PATCH-style updates). Pick creates a subset. Omit excludes properties. Record maps keys to values. These reduce duplication and keep your types in sync with the source of truth.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Typing Context',
      code: `import { createContext, useContext, useState, ReactNode } from 'react';

// 1. Define the context shape
interface AuthContextType {
  user: { id: number; name: string } | null;
  login: (name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// 2. Create context with a meaningful default (or null + guard)
const AuthContext = createContext<AuthContextType | null>(null);

// 3. Custom hook with type guard
function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;  // TypeScript now knows this is not null
}

// 4. Provider component
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ id: number; name: string } | null>(null);

  const login = (name: string) => setUser({ id: Date.now(), name });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

// 5. Consuming the context — fully typed
function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Hello, {user!.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <span>Please log in</span>
      )}
    </nav>
  );
}`,
      explanation:
        'The pattern is: create context as Type | null, then write a custom hook that throws if context is null. This way every consumer gets a guaranteed non-null value with full type safety, and you get a clear error if someone forgets to wrap with the Provider.',
    },
    {
      type: 'code',
      language: 'tsx',
      title: 'Discriminated Unions for Component Props',
      code: `// Instead of making props optionally undefined with complex logic,
// use discriminated unions to define mutually exclusive prop shapes.

// Example: A notification component with different types
type NotificationProps =
  | { variant: 'success'; message: string }
  | { variant: 'error'; message: string; retry: () => void }
  | { variant: 'loading'; progress: number };

function Notification(props: NotificationProps) {
  switch (props.variant) {
    case 'success':
      return <div className="success">{props.message}</div>;
    case 'error':
      return (
        <div className="error">
          <p>{props.message}</p>
          <button onClick={props.retry}>Retry</button>
        </div>
      );
    case 'loading':
      return <progress value={props.progress} max={100} />;
  }
}

// Usage — TypeScript enforces the correct props for each variant
<Notification variant="success" message="Saved!" />
<Notification variant="error" message="Failed" retry={() => refetch()} />
<Notification variant="loading" progress={45} />

// These would cause type errors:
// <Notification variant="success" retry={() => {}} />  ✗ success has no retry
// <Notification variant="loading" message="hi" />      ✗ loading has no message
// <Notification variant="error" message="oops" />      ✗ error requires retry`,
      explanation:
        'A discriminated union uses a common literal property (variant) to distinguish between shapes. Inside a switch/if on that property, TypeScript narrows the type so you can only access properties that exist on that specific variant. This pattern eliminates impossible states and makes components self-documenting.',
    },
    {
      type: 'warning',
      body: 'Avoid using "any" to silence TypeScript errors. It disables all type checking for that value, defeating the purpose of TypeScript. If you need flexibility, use "unknown" (which requires type narrowing before use) or define a proper type/generic.',
    },
  ],
  quiz: [
    {
      id: 'ts-react-q1',
      difficulty: 'basic',
      question: 'What type should you use for the "children" prop in a React component?',
      options: [
        'React.ReactNode',
        'string',
        'JSX.Element',
        'React.Component',
      ],
      correctIndex: 0,
      explanation:
        'React.ReactNode is the broadest type that covers everything React can render: strings, numbers, JSX elements, arrays, null, and undefined. JSX.Element only covers JSX elements and would reject strings or numbers as children.',
    },
    {
      id: 'ts-react-q2',
      difficulty: 'intermediate',
      question: 'When do you need to explicitly provide a generic type to useState?',
      options: [
        'Always — TypeScript cannot infer state types',
        'When the initial value does not represent all possible future values (e.g., null for an object loaded later)',
        'Only when using useState with objects',
        'Never — TypeScript always infers the correct type',
      ],
      correctIndex: 1,
      explanation:
        'TypeScript infers the type from the initial value. useState(0) infers number, useState("") infers string. But useState(null) infers null only, which is too narrow if you later want to store a User object. In that case, you write useState<User | null>(null).',
    },
    {
      id: 'ts-react-q3',
      difficulty: 'intermediate',
      question: 'What does Omit<User, "id" | "createdAt"> produce?',
      options: [
        'A type with only the id and createdAt properties',
        'A type with all User properties except id and createdAt',
        'A type where id and createdAt are optional',
        'A type that is identical to User',
      ],
      correctIndex: 1,
      explanation:
        'Omit<T, Keys> creates a new type by excluding the specified keys from T. It is the inverse of Pick. This is commonly used for form input types where some fields (like id) are generated on the server.',
    },
    {
      id: 'ts-react-q4',
      difficulty: 'advanced',
      question: 'What is the advantage of discriminated unions for component props?',
      options: [
        'They make all props optional for convenience',
        'They allow a component to accept any combination of props',
        'They enforce mutually exclusive prop shapes based on a shared literal property, preventing impossible states',
        'They automatically generate documentation for the component',
      ],
      correctIndex: 2,
      explanation:
        'Discriminated unions use a literal type property (like variant) to create distinct, mutually exclusive prop shapes. TypeScript narrows the type inside switch/if statements on that property, ensuring you only access props that exist for each variant. This eliminates impossible states at compile time.',
    },
  ],
};

export default topic;
