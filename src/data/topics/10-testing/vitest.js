const topic = {
  id: 'vitest',
  title: 'Vitest',
  section: 'testing',
  sectionTitle: 'Testing',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'Vitest is a blazing-fast unit testing framework built on top of Vite. Because it shares the same configuration, plugins, and transformation pipeline as your Vite dev server, there is virtually zero setup to start testing a Vite-based React project. It provides a Jest-compatible API (describe, it, expect), native ESM support, TypeScript out of the box, and an optional browser mode. If you already know Jest, switching to Vitest is nearly effortless — most tests run without any changes.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`,
      explanation:
        'vitest is the test runner. @testing-library/react provides utilities for rendering React components in tests. @testing-library/jest-dom adds custom matchers like toBeInTheDocument(). jsdom provides a browser-like DOM environment for Node.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Vite Config with Vitest',
      code: `// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    // Vitest config lives inside the vite config
    globals: true,           // no need to import describe, it, expect
    environment: 'jsdom',    // simulate a browser DOM
    setupFiles: './src/test/setup.js',
    css: true,               // process CSS imports (won't fail on import)
    coverage: {
      provider: 'v8',        // or 'istanbul'
      reporter: ['text', 'html', 'lcov'],
      exclude: ['node_modules/', 'src/test/'],
    },
  },
});`,
      explanation:
        'Unlike Jest, you do not need a separate config file. The test block goes directly inside vite.config.js. Setting globals: true makes describe, it, and expect available everywhere without importing them. The environment option tells Vitest to use jsdom so document and window exist in your tests.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Setup File',
      code: `// src/test/setup.js
import '@testing-library/jest-dom';`,
      explanation:
        'The setup file runs before every test file. Importing jest-dom here makes custom matchers like toBeInTheDocument() and toHaveTextContent() available in all tests without additional imports.',
    },
    {
      type: 'code',
      language: 'json',
      title: 'package.json Scripts',
      code: `{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage",
    "test:ui": "vitest --ui"
  }
}`,
      explanation:
        'vitest starts in watch mode by default (re-runs tests when files change). vitest run executes once and exits, useful for CI. The --ui flag opens a beautiful browser-based test dashboard.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Writing Your First Test — describe / it / expect',
      code: `// src/utils/math.js
export function add(a, b) {
  return a + b;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// src/utils/math.test.js
import { describe, it, expect } from 'vitest';
import { add, clamp } from './math';

describe('add', () => {
  it('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('handles negative numbers', () => {
    expect(add(-1, -2)).toBe(-3);
  });

  it('returns zero when adding opposites', () => {
    expect(add(5, -5)).toBe(0);
  });
});

describe('clamp', () => {
  it('returns the value when within range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('clamps to min when value is below', () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });

  it('clamps to max when value is above', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});`,
      explanation:
        'describe groups related tests. it (or test) defines a single test case. expect creates an assertion. If globals: true is set in the config, you can omit the import statement. The API is identical to Jest so existing tests migrate with no changes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Testing React Components',
      code: `// src/components/Counter.jsx
import { useState } from 'react';

export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial);

  return (
    <div>
      <p data-testid="count">Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// src/components/Counter.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Counter from './Counter';

describe('Counter', () => {
  it('renders with default count of 0', () => {
    render(<Counter />);
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 0');
  });

  it('renders with a custom initial value', () => {
    render(<Counter initial={10} />);
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 10');
  });

  it('increments count on button click', () => {
    render(<Counter />);
    fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 1');
  });

  it('resets count to 0', () => {
    render(<Counter initial={5} />);
    fireEvent.click(screen.getByText('Increment'));
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 0');
  });
});`,
      explanation:
        'render() mounts the component into a virtual DOM. screen provides queries like getByText and getByTestId to find elements. fireEvent simulates user interactions. Each test is isolated — the component is freshly rendered every time.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Mocking — Functions, Modules, and Timers',
      code: `import { describe, it, expect, vi, beforeEach } from 'vitest';

// 1. Mock a function
const callback = vi.fn();
callback('hello');
expect(callback).toHaveBeenCalledWith('hello');
expect(callback).toHaveBeenCalledTimes(1);

// 2. Mock a module
vi.mock('./api', () => ({
  fetchUser: vi.fn().mockResolvedValue({ name: 'Alice' }),
}));

import { fetchUser } from './api';

describe('fetchUser mock', () => {
  it('returns the mocked user', async () => {
    const user = await fetchUser(1);
    expect(user).toEqual({ name: 'Alice' });
    expect(fetchUser).toHaveBeenCalledWith(1);
  });
});

// 3. Mock timers
describe('delayed greeting', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('calls the callback after 1 second', () => {
    const greet = vi.fn();
    setTimeout(greet, 1000);

    vi.advanceTimersByTime(1000);
    expect(greet).toHaveBeenCalledTimes(1);
  });
});`,
      explanation:
        'vi.fn() creates a spy that records calls. vi.mock() replaces an entire module with mock implementations — Vitest hoists the call so it runs before imports. vi.useFakeTimers() replaces setTimeout/setInterval with controllable versions. These APIs mirror Jest (jest.fn, jest.mock, jest.useFakeTimers).',
    },
    {
      type: 'code',
      language: 'js',
      title: 'In-Source Testing',
      code: `// src/utils/slug.js
export function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\\w\\s-]/g, '')
    .replace(/[\\s_]+/g, '-');
}

// In-source tests — only included in test builds, stripped from production
if (import.meta.vitest) {
  const { describe, it, expect } = import.meta.vitest;

  describe('slugify', () => {
    it('converts to lowercase', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    it('removes special characters', () => {
      expect(slugify('Hello! @World#')).toBe('hello-world');
    });

    it('trims whitespace', () => {
      expect(slugify('  spaced  ')).toBe('spaced');
    });
  });
}`,
      explanation:
        'In-source testing lets you write tests right next to the code they cover. The import.meta.vitest block is tree-shaken out of production builds. To enable it, add define: { "import.meta.vitest": "undefined" } in your Vite config (for production) and includeSource: ["src/**/*.js"] in the test config.',
    },
    {
      type: 'tip',
      body: 'Use vitest --ui to launch an interactive browser-based test dashboard. It shows test results, code coverage, and lets you re-run specific tests with a click. Install it with npm install -D @vitest/ui.',
    },
    {
      type: 'text',
      body: 'Vitest vs Jest: The core APIs (describe, it, expect, vi/jest) are nearly identical. The key differences are: Vitest uses Vite for transforms so it natively handles ESM, TypeScript, and JSX without Babel. Vitest is significantly faster for Vite projects because it reuses cached transforms. Vitest supports in-source testing. Jest has a larger ecosystem of plugins and community resources. If your project already uses Vite, Vitest is the clear choice. For non-Vite projects, Jest remains a solid option.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Running Coverage',
      code: `# Install the coverage provider
npm install -D @vitest/coverage-v8

# Run with coverage
npx vitest run --coverage

# Output:
# ✓ src/utils/math.test.js (3 tests)
# ✓ src/components/Counter.test.jsx (4 tests)
#
# ----------|---------|----------|---------|---------|
# File      | % Stmts | % Branch | % Funcs | % Lines |
# ----------|---------|----------|---------|---------|
# All files |   94.12 |    85.71 |     100 |   94.12 |
# ----------|---------|----------|---------|---------|`,
      explanation:
        'Coverage tells you what percentage of your code is exercised by tests. The v8 provider uses the V8 engine built-in coverage, which is fast. The html reporter generates a browsable report in the coverage/ directory where you can see exactly which lines are covered or missed.',
    },
    {
      type: 'warning',
      body: 'Do not aim for 100% coverage blindly. Focus on testing critical business logic, edge cases, and user-facing behavior. Over-testing implementation details makes tests brittle and slows down refactoring.',
    },
  ],
  quiz: [
    {
      id: 'vitest-q1',
      difficulty: 'basic',
      question: 'Where does Vitest configuration go in a Vite project?',
      options: [
        'Inside the test property of vite.config.js',
        'In a separate vitest.config.js (required)',
        'In package.json under the "vitest" key',
        'In jest.config.js',
      ],
      correctIndex: 0,
      explanation:
        'Vitest configuration lives inside the test property of your existing vite.config.js. This is one of its biggest advantages — no separate config file needed. A separate vitest.config.js is supported but not required.',
    },
    {
      id: 'vitest-q2',
      difficulty: 'intermediate',
      question: 'What does vi.mock() do in Vitest?',
      options: [
        'Creates a spy function that records calls',
        'Replaces an entire module with mock implementations',
        'Delays test execution to simulate async behavior',
        'Generates random test data for property-based testing',
      ],
      correctIndex: 1,
      explanation:
        'vi.mock() replaces all exports of a module with mock implementations. Vitest hoists the call to the top of the file so the mock is in place before any imports execute. vi.fn() is used for creating individual spy functions.',
    },
    {
      id: 'vitest-q3',
      difficulty: 'intermediate',
      question: 'What is in-source testing in Vitest?',
      options: [
        'Running tests inside the browser instead of Node.js',
        'Writing tests in the same file as the source code, guarded by import.meta.vitest',
        'Automatically generating tests from source code using AI',
        'Testing code without any imports or dependencies',
      ],
      correctIndex: 1,
      explanation:
        'In-source testing lets you write tests inside the same file as the code being tested, wrapped in an if (import.meta.vitest) block. These tests are tree-shaken out of production builds, so they only run during testing.',
    },
    {
      id: 'vitest-q4',
      difficulty: 'advanced',
      question: 'Why is Vitest significantly faster than Jest for Vite-based projects?',
      options: [
        'Vitest uses a different assertion library that is faster',
        'Vitest runs tests in the browser instead of Node.js',
        'Vitest reuses the Vite transformation pipeline and cached modules',
        'Vitest skips tests that have not changed since the last run',
      ],
      correctIndex: 2,
      explanation:
        'Vitest leverages the same Vite dev server pipeline and module cache. It does not need to set up Babel transforms, ts-jest, or module mappers the way Jest does. This shared pipeline means near-instant startup and transform times.',
    },
  ],
};

export default topic;
