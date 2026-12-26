const topic = {
  id: 'frontend-system-design',
  title: 'Frontend System Design for React',
  section: 'system-design',
  sectionTitle: 'Performance Profiling & System Design',
  difficulty: 'advanced',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'In mid-to-senior interviews, you will often be asked: <em>"Design a Twitter feed / Notion editor / Google Docs / E-commerce storefront in React."</em> Having a structured framework (<strong>RADIO</strong>: Requirements, Architecture, Data Model, Interface/API, Optimizations) sets you apart.',
    },
    {
      type: 'text',
      body: '<strong>1. Categorize State Properly (Crucial Architecture Question):</strong>\n• <strong>Server State:</strong> API data, caching, pagination, optimistic updates → <em>TanStack Query / SWR</em>.\n• <strong>URL State:</strong> Filters, search query, active tab, page number (shareable & bookmarkable!) → <em>React Router searchParams</em>.\n• <strong>Local UI State:</strong> Modal open/close, hover, accordion → <em>useState / useReducer</em>.\n• <strong>Global Client State:</strong> Theme, auth session, shopping cart → <em>Zustand / Context</em>.\n• <strong>Form State:</strong> Field values, dirty/touched, validation → <em>React Hook Form</em>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Normalized State & Optimistic Updates Pattern',
      code: `// Normalized entity map for O(1) lookups & updates (great for feeds/chat)
const state = {
  postsById: {
    'p1': { id: 'p1', title: 'Hello', authorId: 'u1', liked: false },
  },
  postIds: ['p1'],
  usersById: {
    'u1': { id: 'u1', name: 'Ada' },
  },
};

// Headless UI + Composition pattern for Design Systems
function Select({ value, onChange, children }) {
  // Owns keyboard nav, ARIA, open state—exposes flexible UI slots
  return <SelectContext.Provider value={{ value, onChange }}>{children}</SelectContext.Provider>;
}`,
      explanation: 'Normalizing nested API responses by ID avoids duplicating user objects across 100 posts and makes optimistic updates (like toggling a like) O(1).',
    },
    {
      type: 'text',
      body: '<strong>Real-Time & Scale Considerations:</strong>\n• <strong>Real-time updates:</strong> WebSockets (bidirectional: chat, collaborative editing) vs. Server-Sent Events / SSE (unidirectional: live notifications, stock tickers) vs. Short Polling.\n• <strong>Resilience:</strong> Error Boundaries per feature widget (so a broken sidebar does not crash the whole app), retry with exponential backoff, offline queue.\n• <strong>Monorepos & Micro-Frontends:</strong> Shared UI package + ESLint/TS configs via Turborepo/Nx; Module Federation only when independent team deployments truly justify the complexity.',
    },
  ],
  quiz: [
    {
      id: 'sys-q1',
      difficulty: 'intermediate',
      question: 'Where should search filters, sort order, and current page number ideally live in a React app?',
      options: [
        'In Redux only',
        'In URL query parameters (useSearchParams) so links are shareable and survive refresh',
        'In sessionStorage',
        'In a ref',
      ],
      correctIndex: 1,
      explanation: 'Storing filters and pagination in the URL makes views bookmarkable, shareable, and compatible with browser Back/Forward navigation.',
    },
    {
      id: 'sys-q2',
      difficulty: 'intermediate',
      question: 'When should you prefer Server-Sent Events (SSE) over WebSockets?',
      options: [
        'When you need low-latency bidirectional gaming',
        'When updates only flow from server to client (e.g., live feeds, notifications, AI token streaming)',
        'When you need binary peer-to-peer video',
        'When the browser does not support HTTP',
      ],
      correctIndex: 1,
      explanation: 'SSE works over standard HTTP with automatic reconnection and is simpler than WebSockets when communication is server-to-client.',
    },
    {
      id: 'sys-q3',
      difficulty: 'advanced',
      question: 'Why do large feeds or chat apps normalize entities into { byId, allIds }?',
      options: [
        'To satisfy JSX syntax rules',
        'To avoid duplicating nested data and enable O(1) updates by ID',
        'To disable garbage collection',
        'Because JSON does not support arrays',
      ],
      correctIndex: 1,
      explanation: 'Normalization keeps a single source of truth for each entity (like a user profile) and lets you update an item in O(1) without scanning arrays.',
    },
    {
      id: 'sys-q4',
      difficulty: 'intermediate',
      question: 'Why should you place Error Boundaries around individual feature widgets rather than only at the root?',
      options: [
        'Root Error Boundaries are deprecated',
        'To isolate failures so one crashing widget shows a local fallback instead of taking down the entire page',
        'To speed up Vite HMR',
        'To catch async fetch errors automatically',
      ],
      correctIndex: 1,
      explanation: 'Granular Error Boundaries contain blast radius: a failing chart or comment widget can show a retry card while the rest of the app stays usable.',
    },
  ],
};

export default topic;
