const topic = {
  id: 'jest',
  title: 'Jest',
  section: 'testing',
  sectionTitle: 'Testing',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Jest is a comprehensive JavaScript testing framework maintained by Meta. It provides a complete testing solution out of the box: a test runner, assertion library, mocking utilities, code coverage, and snapshot testing. Jest runs tests in parallel in isolated Node.js processes, provides a watch mode for rapid development feedback, and integrates with virtually every JavaScript project. While Vitest has become popular for Vite projects, Jest remains the most widely used testing framework in the React ecosystem.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Test Structure: describe, it, and expect',
      code: `// math.js
export function add(a, b) {
  return a + b;
}

export function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

export function calculateDiscount(price, percentage) {
  if (percentage < 0 || percentage > 100) {
    throw new RangeError('Percentage must be between 0 and 100');
  }
  return price - (price * percentage) / 100;
}

// math.test.js
import { add, divide, calculateDiscount } from './math';

// describe groups related tests
describe('Math utilities', () => {

  // Nested describe for sub-grouping
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should handle negative numbers', () => {
      expect(add(-1, -2)).toBe(-3);
    });

    it('should handle zero', () => {
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('divide', () => {
    it('should divide two numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    it('should return a decimal result', () => {
      expect(divide(7, 2)).toBeCloseTo(3.5);
    });

    it('should throw when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });
  });

  describe('calculateDiscount', () => {
    it('should apply a percentage discount', () => {
      expect(calculateDiscount(100, 20)).toBe(80);
    });

    it('should throw for invalid percentages', () => {
      expect(() => calculateDiscount(100, -5)).toThrow(RangeError);
      expect(() => calculateDiscount(100, 150)).toThrow(RangeError);
    });
  });
});`,
      explanation:
        'describe blocks group related tests and can be nested for organization. it (or test) defines individual test cases. expect creates an assertion, and matchers like toBe, toBeCloseTo, and toThrow verify the result. toBe uses Object.is for strict equality. toBeCloseTo handles floating-point comparison. toThrow must wrap the call in a function to catch the error.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Common Matchers',
      code: `describe('Jest matchers', () => {
  // Exact equality
  test('toBe for primitives', () => {
    expect(2 + 2).toBe(4);
    expect('hello').toBe('hello');
    expect(true).toBe(true);
  });

  // Deep equality for objects and arrays
  test('toEqual for objects and arrays', () => {
    expect({ name: 'Alice', age: 30 }).toEqual({ name: 'Alice', age: 30 });
    expect([1, 2, 3]).toEqual([1, 2, 3]);
    // toBe would FAIL here because they are different references
  });

  // Partial matching
  test('toMatchObject for partial comparison', () => {
    const user = { name: 'Alice', age: 30, email: 'alice@test.com' };
    expect(user).toMatchObject({ name: 'Alice', age: 30 });
  });

  // Truthiness
  test('truthiness matchers', () => {
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect('value').toBeDefined();
    expect(1).toBeTruthy();
    expect(0).toBeFalsy();
  });

  // Numbers
  test('number matchers', () => {
    expect(10).toBeGreaterThan(5);
    expect(10).toBeGreaterThanOrEqual(10);
    expect(5).toBeLessThan(10);
    expect(0.1 + 0.2).toBeCloseTo(0.3); // floating point safe
  });

  // Strings
  test('string matchers', () => {
    expect('Hello World').toContain('World');
    expect('user@example.com').toMatch(/^[\\w.]+@[\\w.]+\\.[a-z]+$/i);
  });

  // Arrays
  test('array matchers', () => {
    const fruits = ['apple', 'banana', 'cherry'];
    expect(fruits).toContain('banana');
    expect(fruits).toHaveLength(3);
    expect(fruits).toEqual(expect.arrayContaining(['cherry', 'apple']));
  });

  // Negation with .not
  test('negating matchers', () => {
    expect(5).not.toBe(10);
    expect([1, 2]).not.toContain(3);
    expect({ a: 1 }).not.toEqual({ a: 2 });
  });
});`,
      explanation:
        'Jest provides a rich set of matchers for different data types. toBe checks strict equality (same reference for objects). toEqual performs deep equality, making it the right choice for objects and arrays. toMatchObject checks that the expected object is a subset of the received object. toMatch works with regular expressions on strings. expect.arrayContaining checks if an array contains all specified elements regardless of order.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Mocking with jest.fn and jest.mock',
      code: `// userService.js
import { fetchUser } from './api';

export async function getUserDisplayName(userId) {
  const user = await fetchUser(userId);
  return \`\${user.firstName} \${user.lastName}\`;
}

export function processItems(items, callback) {
  return items.map((item) => callback(item));
}

// userService.test.js
import { getUserDisplayName, processItems } from './userService';
import { fetchUser } from './api';

// Mock the entire api module
jest.mock('./api');

describe('userService', () => {
  // Reset mocks between tests
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('getUserDisplayName', () => {
    it('should return the formatted display name', async () => {
      // Configure the mock to return specific data
      fetchUser.mockResolvedValue({
        firstName: 'John',
        lastName: 'Doe',
      });

      const result = await getUserDisplayName(42);

      expect(result).toBe('John Doe');
      // Verify the mock was called correctly
      expect(fetchUser).toHaveBeenCalledTimes(1);
      expect(fetchUser).toHaveBeenCalledWith(42);
    });

    it('should propagate errors from fetchUser', async () => {
      fetchUser.mockRejectedValue(new Error('User not found'));

      await expect(getUserDisplayName(999)).rejects.toThrow('User not found');
    });
  });

  describe('processItems', () => {
    it('should call the callback for each item', () => {
      // jest.fn() creates a mock function
      const mockCallback = jest.fn((x) => x * 2);

      const result = processItems([1, 2, 3], mockCallback);

      expect(result).toEqual([2, 4, 6]);
      expect(mockCallback).toHaveBeenCalledTimes(3);
      expect(mockCallback).toHaveBeenNthCalledWith(1, 1);
      expect(mockCallback).toHaveBeenNthCalledWith(2, 2);
      expect(mockCallback).toHaveBeenNthCalledWith(3, 3);
    });
  });
});`,
      explanation:
        'jest.mock("./api") replaces the real module with automatic mocks where every export becomes a jest.fn(). You then configure these mocks per test: mockResolvedValue for async success, mockRejectedValue for async failure, mockReturnValue for sync. jest.fn() creates standalone mock functions you can pass as callbacks, then inspect with matchers like toHaveBeenCalledTimes, toHaveBeenCalledWith, and toHaveBeenNthCalledWith. Always reset mocks between tests to prevent leaking state.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Async Testing and Setup/Teardown',
      code: `// database.js (simulated)
let connection = null;

export function connect(url) {
  connection = { url, connected: true };
  return connection;
}

export function disconnect() {
  connection = null;
}

export async function fetchRecords(table) {
  // Simulated async database query
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Record 1' },
        { id: 2, name: 'Record 2' },
      ]);
    }, 100);
  });
}

// database.test.js
import { connect, disconnect, fetchRecords } from './database';

describe('Database operations', () => {
  // Runs once before all tests in this describe block
  beforeAll(() => {
    connect('test://localhost');
  });

  // Runs once after all tests in this describe block
  afterAll(() => {
    disconnect();
  });

  // Runs before each individual test
  beforeEach(() => {
    // Reset any test-specific state
  });

  // Async test with async/await
  it('should fetch records from the database', async () => {
    const records = await fetchRecords('users');

    expect(records).toHaveLength(2);
    expect(records[0]).toEqual({ id: 1, name: 'Record 1' });
  });

  // Async test with resolves/rejects
  it('should resolve with an array', () => {
    return expect(fetchRecords('users')).resolves.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 1 }),
      ])
    );
  });

  // Testing with fake timers
  it('should handle timeouts with fake timers', () => {
    jest.useFakeTimers();

    const callback = jest.fn();
    setTimeout(callback, 5000);

    // Time hasn't passed yet
    expect(callback).not.toHaveBeenCalled();

    // Fast-forward time
    jest.advanceTimersByTime(5000);

    expect(callback).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
  });
});`,
      explanation:
        'beforeAll and afterAll run once per describe block for expensive setup like database connections. beforeEach and afterEach run before and after every test for per-test isolation. Async tests can use async/await, return a promise, or use resolves/rejects matchers. jest.useFakeTimers() replaces setTimeout and setInterval with controllable fakes. advanceTimersByTime simulates the passage of time without actually waiting.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Snapshot Testing',
      code: `// formatters.js
export function formatAddress(address) {
  return {
    formatted: \`\${address.street}\\n\${address.city}, \${address.state} \${address.zip}\`,
    components: {
      line1: address.street,
      line2: \`\${address.city}, \${address.state} \${address.zip}\`,
    },
  };
}

// formatters.test.js
import { formatAddress } from './formatters';

describe('formatAddress', () => {
  it('should format a US address correctly', () => {
    const result = formatAddress({
      street: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zip: '62701',
    });

    // First run: creates a snapshot file
    // Subsequent runs: compares output against saved snapshot
    expect(result).toMatchSnapshot();
  });

  // Inline snapshots are stored directly in the test file
  it('should format with inline snapshot', () => {
    const result = formatAddress({
      street: '456 Oak Ave',
      city: 'Portland',
      state: 'OR',
      zip: '97201',
    });

    expect(result).toMatchInlineSnapshot(\`
      {
        "components": {
          "line1": "456 Oak Ave",
          "line2": "Portland, OR 97201",
        },
        "formatted": "456 Oak Ave
      Portland, OR 97201",
      }
    \`);
  });
});

// To update outdated snapshots:
// jest --updateSnapshot  (or jest -u)`,
      explanation:
        'Snapshot testing captures the output of a function or component and saves it to a file. On subsequent runs, Jest compares the new output against the saved snapshot. If they differ, the test fails, alerting you to unexpected changes. toMatchSnapshot saves to an external .snap file. toMatchInlineSnapshot stores the snapshot directly in the test code. Use jest -u to update snapshots when changes are intentional. Snapshots work best for stable output like serialized data or rendered component trees.',
    },
    {
      type: 'tip',
      body: 'Use jest.spyOn(object, "method") instead of jest.mock() when you only want to mock a single method on an existing object while keeping the rest of its behavior. spyOn also lets you restore the original implementation with mockRestore(), which is cleaner than resetting entire module mocks.',
    },
    {
      type: 'warning',
      body: 'Snapshot tests are easy to write but can become a maintenance burden. Developers often update snapshots without carefully reviewing changes, which defeats their purpose. Keep snapshots small and focused. Avoid snapshotting large component trees or frequently changing output. Prefer explicit assertions (toBe, toEqual) for critical business logic.',
    },
  ],
  quiz: [
    {
      id: 'jest-q1',
      difficulty: 'basic',
      question: 'What is the difference between toBe and toEqual in Jest?',
      options: [
        'toBe is for numbers and toEqual is for strings',
        'toBe checks strict reference equality (Object.is), while toEqual performs deep equality comparison for objects and arrays',
        'toBe is faster than toEqual',
        'There is no difference; they are aliases',
      ],
      correctIndex: 1,
      explanation:
        'toBe uses Object.is, which checks that two values are the exact same reference. For primitives, this works like ===. For objects and arrays, toBe only passes if they are the same object in memory. toEqual recursively checks that two objects have the same structure and values, even if they are different references. Use toBe for primitives and toEqual for objects/arrays.',
    },
    {
      id: 'jest-q2',
      difficulty: 'intermediate',
      question: 'What does jest.mock("./api") do when called at the top of a test file?',
      options: [
        'It deletes the api module from the filesystem',
        'It replaces every export of the module with jest.fn() mock functions that you can configure and inspect',
        'It imports the real module but makes it read-only',
        'It only mocks the default export of the module',
      ],
      correctIndex: 1,
      explanation:
        'jest.mock automatically replaces the module with a mock version where every exported function becomes a jest.fn(). This lets you control return values with mockReturnValue or mockResolvedValue and verify calls with toHaveBeenCalledWith. The real module code never runs, isolating your test from external dependencies.',
    },
    {
      id: 'jest-q3',
      difficulty: 'intermediate',
      question: 'How do you test that an async function rejects with a specific error?',
      options: [
        'expect(fn()).toThrow("error message")',
        'await expect(fn()).rejects.toThrow("error message")',
        'expect(fn).rejects("error message")',
        'try { await fn() } catch (e) { /* no assertion needed */ }',
      ],
      correctIndex: 1,
      explanation:
        'For async functions that should reject, use await expect(fn()).rejects.toThrow(). The rejects modifier unwraps the rejected promise and then applies the matcher. Without await, the test might pass even if the assertion fails because Jest would not wait for the promise. Always await expect assertions on promises.',
    },
    {
      id: 'jest-q4',
      difficulty: 'advanced',
      question: 'What is the risk of overusing snapshot testing?',
      options: [
        'Snapshots consume too much memory during test runs',
        'Developers often update snapshots without carefully reviewing changes, hiding regressions, and large snapshots become noise that nobody reads',
        'Snapshot files cannot be committed to version control',
        'Snapshots slow down the test runner significantly',
      ],
      correctIndex: 1,
      explanation:
        'The biggest risk of snapshot testing is that when a snapshot fails, the easiest path is to press "u" to update it without reviewing the diff. Over time, this erodes the value of the tests. Large snapshots are especially problematic because meaningful changes get lost in hundreds of lines of diff. Keep snapshots small and focused, and prefer explicit assertions for critical logic.',
    },
  ],
};

export default topic;
