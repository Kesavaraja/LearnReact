const topic = {
  id: 'react-testing-library',
  title: 'React Testing Library',
  section: 'testing',
  sectionTitle: 'Testing',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'React Testing Library (RTL) is a lightweight testing utility that encourages testing components the way users interact with them. Its core philosophy is: the more your tests resemble the way your software is used, the more confidence they give you. Instead of testing implementation details like state values, instance methods, or component structure, RTL provides utilities to query the DOM the same way a user would: by text content, labels, roles, and placeholders. This makes tests resilient to refactors that change implementation without changing behavior.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Rendering and Querying',
      code: `import { render, screen } from '@testing-library/react';

function Greeting({ name }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p role="status">Welcome to the app</p>
      <img src="/avatar.png" alt="User avatar" />
    </div>
  );
}

describe('Greeting', () => {
  it('should display the user name in a heading', () => {
    render(<Greeting name="Alice" />);

    // getByRole: preferred query, uses accessible role + name
    const heading = screen.getByRole('heading', { name: /hello, alice/i });
    expect(heading).toBeInTheDocument();
  });

  it('should show a welcome message', () => {
    render(<Greeting name="Bob" />);

    // getByText: finds by visible text content
    expect(screen.getByText(/welcome to the app/i)).toBeInTheDocument();
  });

  it('should render the avatar image', () => {
    render(<Greeting name="Carol" />);

    // getByAltText: finds images by their alt attribute
    const avatar = screen.getByAltText('User avatar');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute('src', '/avatar.png');
  });

  it('should show the welcome status', () => {
    render(<Greeting name="Dave" />);

    // getByRole with 'status' finds elements with role="status"
    expect(screen.getByRole('status')).toHaveTextContent('Welcome to the app');
  });
});`,
      explanation:
        'render() mounts the component into a DOM container. screen provides query methods to find elements. getByRole is the preferred query because it mirrors how assistive technology and users perceive the page. The name option matches the accessible name (text content for headings, label for inputs). Using regex with the i flag makes queries resilient to capitalization changes. toBeInTheDocument and toHaveAttribute come from jest-dom.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Query Variants: getBy, queryBy, findBy',
      code: `import { render, screen } from '@testing-library/react';
import { useState, useEffect } from 'react';

function Notification({ message, type }) {
  if (!message) return null;

  return (
    <div role="alert" className={type}>
      {message}
    </div>
  );
}

function AsyncMessage() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage('Data loaded successfully');
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return message ? <p>{message}</p> : <p>Loading...</p>;
}

describe('Query variants', () => {
  // getBy: throws if not found or if multiple found
  // Use when the element MUST exist
  it('getBy throws when element is missing', () => {
    render(<Notification message="Success!" type="success" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Success!');
    // screen.getByText('Nonexistent') would THROW an error
  });

  // queryBy: returns null if not found (does NOT throw)
  // Use to assert that an element does NOT exist
  it('queryBy returns null for missing elements', () => {
    render(<Notification message={null} type="info" />);

    // queryByRole returns null instead of throwing
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  // findBy: returns a promise, waits for the element to appear
  // Use for elements that appear asynchronously
  it('findBy waits for async elements', async () => {
    render(<AsyncMessage />);

    // Initially shows "Loading..."
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    // findByText waits (up to 1000ms by default) for the element
    const message = await screen.findByText('Data loaded successfully');
    expect(message).toBeInTheDocument();

    // "Loading..." should be gone
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });
});`,
      explanation:
        'RTL provides three variants of each query. getBy throws immediately if the element is not found, making test failures clear and immediate. queryBy returns null instead of throwing, which is essential for asserting that elements do NOT exist. findBy returns a promise that resolves when the element appears in the DOM, polling with a default timeout of 1000ms. All three also have *AllBy variants (getAllByRole, queryAllByText, findAllByRole) that return arrays.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'User Interactions with userEvent',
      code: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('All fields are required');
      return;
    }
    onSubmit({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Sign In</button>
    </form>
  );
}

describe('LoginForm', () => {
  it('should submit with email and password', async () => {
    const handleSubmit = jest.fn();
    const user = userEvent.setup();

    render(<LoginForm onSubmit={handleSubmit} />);

    // Type into inputs using accessible labels
    await user.type(screen.getByLabelText(/email/i), 'alice@test.com');
    await user.type(screen.getByLabelText(/password/i), 'secret123');

    // Click the submit button
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(handleSubmit).toHaveBeenCalledWith({
      email: 'alice@test.com',
      password: 'secret123',
    });
  });

  it('should show an error when fields are empty', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={jest.fn()} />);

    // Click submit without filling in fields
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'All fields are required'
    );
  });

  it('should clear the field and retype', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={jest.fn()} />);

    const emailInput = screen.getByLabelText(/email/i);

    await user.type(emailInput, 'wrong@email.com');
    await user.clear(emailInput);
    await user.type(emailInput, 'correct@email.com');

    expect(emailInput).toHaveValue('correct@email.com');
  });
});`,
      explanation:
        'userEvent simulates real user interactions more accurately than fireEvent. Always call userEvent.setup() to create a user instance and await its methods. user.type() fires keyDown, keyPress, input, and keyUp events for each character, matching real browser behavior. user.click() fires pointerDown, mouseDown, pointerUp, mouseUp, and click in sequence. getByLabelText finds inputs by their associated label text, which is how users identify form fields.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'waitFor and Async Patterns',
      code: `import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

function SearchResults() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    const response = await fetch(\`/api/search?q=\${query}\`);
    const data = await response.json();
    setResults(data.items);
    setLoading(false);
  };

  return (
    <div>
      <input
        aria-label="Search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {loading && <p>Searching...</p>}

      <ul aria-label="Search results">
        {results.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Mock fetch globally
beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('SearchResults', () => {
  it('should display results after searching', async () => {
    global.fetch.mockResolvedValueOnce({
      json: async () => ({
        items: [
          { id: 1, title: 'React Hooks', description: 'Learn hooks' },
          { id: 2, title: 'React Context', description: 'State management' },
        ],
      }),
    });

    const user = userEvent.setup();
    render(<SearchResults />);

    await user.type(screen.getByLabelText(/search/i), 'react');
    await user.click(screen.getByRole('button', { name: /search/i }));

    // waitFor retries until the assertion passes or times out
    await waitFor(() => {
      expect(screen.getByText('React Hooks')).toBeInTheDocument();
    });

    expect(screen.getByText('React Context')).toBeInTheDocument();

    // Verify "Searching..." is gone
    expect(screen.queryByText('Searching...')).not.toBeInTheDocument();
  });

  it('should scope queries with within', async () => {
    global.fetch.mockResolvedValueOnce({
      json: async () => ({
        items: [
          { id: 1, title: 'Item A', description: 'First' },
          { id: 2, title: 'Item B', description: 'Second' },
        ],
      }),
    });

    const user = userEvent.setup();
    render(<SearchResults />);

    await user.type(screen.getByLabelText(/search/i), 'items');
    await user.click(screen.getByRole('button', { name: /search/i }));

    // within scopes queries to a specific container
    const resultsList = await screen.findByRole('list', {
      name: /search results/i,
    });
    const items = within(resultsList).getAllByRole('listitem');

    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText('Item A')).toBeInTheDocument();
    expect(within(items[1]).getByText('Item B')).toBeInTheDocument();
  });
});`,
      explanation:
        'waitFor repeatedly runs its callback until the assertion passes or the timeout expires (default 1000ms). This is essential for assertions that depend on state updates or async operations. within() scopes queries to a specific DOM container, which is useful when the same text or role appears multiple times on the page. Mocking fetch at the global level and restoring it after each test keeps tests isolated.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Testing Custom Hooks with renderHook',
      code: `import { renderHook, act } from '@testing-library/react';
import { useState } from 'react';

// Custom hook
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

describe('useCounter', () => {
  it('should start with the initial value', () => {
    const { result } = renderHook(() => useCounter(10));

    expect(result.current.count).toBe(10);
  });

  it('should default to 0', () => {
    const { result } = renderHook(() => useCounter());

    expect(result.current.count).toBe(0);
  });

  it('should increment the count', () => {
    const { result } = renderHook(() => useCounter());

    // Wrap state updates in act()
    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('should decrement the count', () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.decrement();
    });

    expect(result.current.count).toBe(4);
  });

  it('should reset to the initial value', () => {
    const { result } = renderHook(() => useCounter(10));

    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(13);

    act(() => {
      result.current.reset();
    });

    expect(result.current.count).toBe(10);
  });

  it('should update when props change', () => {
    const { result, rerender } = renderHook(
      ({ initial }) => useCounter(initial),
      { initialProps: { initial: 0 } }
    );

    expect(result.current.count).toBe(0);

    // Re-render with new props
    rerender({ initial: 100 });

    // Note: count doesn't change because useState only uses
    // initialValue on mount. Call reset to sync.
    act(() => {
      result.current.reset();
    });

    expect(result.current.count).toBe(100);
  });
});`,
      explanation:
        'renderHook renders a hook in a test component and returns the hook\'s return value via result.current. State updates must be wrapped in act() to ensure React processes them synchronously during tests. rerender lets you test the hook with new props. This approach tests hooks in isolation without needing a full component, which is useful for shared hooks that are used across many components.',
    },
    {
      type: 'tip',
      body: 'Follow this query priority from the RTL docs: getByRole > getByLabelText > getByPlaceholderText > getByText > getByDisplayValue > getByAltText > getByTitle > getByTestId. Prefer queries that reflect how users and assistive technology interact with the page. Use data-testid only as a last resort when no semantic query works.',
    },
    {
      type: 'warning',
      body: 'Avoid testing implementation details like component state, internal method calls, or the number of re-renders. If you refactor a component from useState to useReducer, or from a class to a function component, your tests should not break as long as the behavior (what the user sees and does) stays the same. Tests that rely on implementation details are brittle and give false confidence.',
    },
  ],
  quiz: [
    {
      id: 'rtl-q1',
      difficulty: 'basic',
      question: 'What is the core philosophy of React Testing Library?',
      options: [
        'Test every internal state change and lifecycle method',
        'Test components the way users interact with them, focusing on behavior rather than implementation details',
        'Achieve 100% code coverage by testing every line of code',
        'Test only the visual appearance of components with screenshots',
      ],
      correctIndex: 1,
      explanation:
        'React Testing Library is built on the principle that tests should resemble how users interact with your software. Users do not care about state variables, hook internals, or component instances. They care about what they see on the screen and what happens when they click, type, or navigate. Testing behavior makes tests resilient to refactors.',
    },
    {
      id: 'rtl-q2',
      difficulty: 'intermediate',
      question: 'When should you use queryBy instead of getBy?',
      options: [
        'When you expect the element to be in the DOM',
        'When you want to assert that an element does NOT exist, since queryBy returns null instead of throwing',
        'When querying by CSS class names',
        'When the element has multiple matches',
      ],
      correctIndex: 1,
      explanation:
        'getBy throws an error when the element is not found, which is good for elements that must exist. queryBy returns null instead, making it the right choice for asserting absence: expect(screen.queryByText("Error")).not.toBeInTheDocument(). Using getBy for a nonexistent element would throw before the assertion even runs.',
    },
    {
      id: 'rtl-q3',
      difficulty: 'intermediate',
      question: 'Why is userEvent preferred over fireEvent for simulating user interactions?',
      options: [
        'fireEvent has been deprecated in the latest version',
        'userEvent simulates the full sequence of browser events (keyDown, keyPress, input, keyUp for typing) matching real user behavior, while fireEvent dispatches a single event',
        'userEvent runs synchronously, making tests faster',
        'fireEvent does not work with React 18',
      ],
      correctIndex: 1,
      explanation:
        'fireEvent dispatches a single DOM event directly. userEvent simulates the complete event sequence a real browser would produce. For example, user.type() fires focus, keyDown, keyPress, input, and keyUp for each character. user.click() fires pointerDown, mouseDown, pointerUp, mouseUp, and click. This catches bugs that single-event testing would miss.',
    },
    {
      id: 'rtl-q4',
      difficulty: 'advanced',
      question: 'What does the within() utility do in React Testing Library?',
      options: [
        'It limits the test timeout to a specific duration',
        'It scopes all queries to a specific DOM container, useful when the same text or role appears multiple times on the page',
        'It renders a component within a specific React context',
        'It waits for an element to appear within a specified time',
      ],
      correctIndex: 1,
      explanation:
        'within() takes a DOM element and returns a set of query methods (getByText, getByRole, etc.) that only search inside that element. This is essential when a page has duplicate content, like multiple list items with similar text. You first find the container (e.g., a specific list item), then use within() to query only its children.',
    },
  ],
};

export default topic;
