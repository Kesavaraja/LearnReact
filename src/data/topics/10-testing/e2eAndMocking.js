const topic = {
  id: 'e2e-and-mocking',
  title: 'API Mocking (MSW) & E2E Testing',
  section: 'testing',
  sectionTitle: 'Testing',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Unit tests with Vitest/Jest and React Testing Library verify individual components, but interviews also test how you handle <strong>network mocking</strong> and <strong>end-to-end (E2E) user flows</strong>. The two industry-standard tools are <strong>Mock Service Worker (MSW)</strong> and <strong>Playwright</strong> (or Cypress).',
    },
    {
      type: 'text',
      body: '<strong>Why MSW over mocking fetch/axios directly?</strong> Mocking <code>global.fetch</code> or <code>axios.get</code> couples your tests to implementation details. MSW intercepts real HTTP requests at the network level, so your component, TanStack Query hooks, and Fetch/Axios logic all run unaltered.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Mocking API Requests with MSW v2',
      code: `// src/mocks/handlers.js
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/users', () => {
    return HttpResponse.json([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ]);
  }),

  http.post('/api/login', async ({ request }) => {
    const body = await request.json();
    if (body.password !== 'secret') {
      return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 });
    }
    return HttpResponse.json({ token: 'fake-jwt' });
  }),
];

// src/mocks/server.js (for Node/Vitest/Jest)
import { setupServer } from 'msw/node';
import { handlers } from './handlers';
export const server = setupServer(...handlers);

// In test setup:
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());`,
      explanation: 'MSW handlers can be shared across unit tests (setupServer), browser development (setupWorker), and Storybook. server.resetHandlers() ensures per-test overrides (like simulating a 500 error) do not leak into other tests.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'E2E Testing a Login & Dashboard Flow with Playwright',
      code: `import { test, expect } from '@playwright/test';

test('user can log in and see dashboard', async ({ page }) => {
  await page.goto('/login');

  // Query by accessible role & label (resilient to CSS refactors)
  await page.getByLabel('Email').fill('dev@example.com');
  await page.getByLabel('Password').fill('secret');
  await page.getByRole('button', { name: /sign in/i }).click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
});`,
      explanation: 'Playwright launches a real browser, waits automatically for elements to be actionable (auto-waiting), and verifies the full stack—routing, cookies, CSS visibility, and network calls.',
    },
    {
      type: 'tip',
      body: 'Testing Trophy (Kent C. Dodds): Static analysis (TypeScript + ESLint) at the base, a few unit tests for pure logic, the largest share in Integration tests (RTL + MSW), and critical user journeys in E2E tests (Playwright/Cypress).',
    },
  ],
  quiz: [
    {
      id: 'e2e-q1',
      difficulty: 'intermediate',
      question: 'Why is Mock Service Worker (MSW) preferred over jest.spyOn(global, "fetch")?',
      options: [
        'MSW skips running React components altogether',
        'MSW intercepts requests at the network layer without coupling tests to fetch vs axios',
        'MSW automatically writes Playwright tests',
        'MSW only works in production',
      ],
      correctIndex: 1,
      explanation: 'MSW intercepts outgoing HTTP requests at the network layer, allowing your real fetch/axios/React Query code to execute as it would in production.',
    },
    {
      id: 'e2e-q2',
      difficulty: 'intermediate',
      question: 'Why should you call server.resetHandlers() in afterEach() when using MSW?',
      options: [
        'To clear localStorage',
        'To prevent per-test error/response overrides from leaking into subsequent tests',
        'To restart the Vite dev server',
        'To recompile TypeScript',
      ],
      correctIndex: 1,
      explanation: 'When a test uses server.use(...) to simulate an error (e.g., 500), resetHandlers() restores the default handlers before the next test runs.',
    },
    {
      id: 'e2e-q3',
      difficulty: 'beginner',
      question: 'Which locator strategy is recommended in Playwright and React Testing Library?',
      options: [
        'CSS class names like .btn-primary-v2',
        'Deep XPath selectors',
        'Accessible roles and labels (getByRole, getByLabel)',
        'Array index of DOM children',
      ],
      correctIndex: 2,
      explanation: 'Role and label queries mirror how users and assistive technologies interact with the page and stay resilient when CSS or DOM wrappers change.',
    },
    {
      id: 'e2e-q4',
      difficulty: 'intermediate',
      question: 'In the Testing Trophy model, which layer should typically have the most tests for a React app?',
      options: [
        'Integration tests (testing components with hooks, routing, and MSW)',
        'End-to-end tests for every edge case',
        'Snapshot tests of every component',
        'CSS unit tests',
      ],
      correctIndex: 0,
      explanation: 'Integration tests offer the best balance of confidence, speed, and maintenance cost compared to isolated unit mocks or slow E2E suites.',
    },
  ],
};

export default topic;
