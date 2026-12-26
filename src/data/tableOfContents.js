export const tableOfContents = [
  {
    id: 'fundamentals',
    title: '1. React Fundamentals',
    topics: [
      { id: 'jsx', title: 'JSX', path: '/fundamentals/jsx' },
      { id: 'components', title: 'Components', path: '/fundamentals/components' },
      { id: 'props', title: 'Props', path: '/fundamentals/props' },
      { id: 'state', title: 'State', path: '/fundamentals/state' },
      { id: 'events', title: 'Event Handling', path: '/fundamentals/events' },
    ],
  },
  {
    id: 'hooks',
    title: '2. React Hooks',
    topics: [
      { id: 'usestate', title: 'useState', path: '/hooks/usestate' },
      { id: 'useeffect', title: 'useEffect', path: '/hooks/useeffect' },
      { id: 'usecontext', title: 'useContext', path: '/hooks/usecontext' },
      { id: 'usereducer', title: 'useReducer', path: '/hooks/usereducer' },
      { id: 'usememo', title: 'useMemo', path: '/hooks/usememo' },
      { id: 'usecallback', title: 'useCallback', path: '/hooks/usecallback' },
      { id: 'useref', title: 'useRef', path: '/hooks/useref' },
      { id: 'uselayouteffect', title: 'useLayoutEffect & Timing', path: '/hooks/uselayouteffect' },
      { id: 'usesyncexternalstore', title: 'useSyncExternalStore', path: '/hooks/usesyncexternalstore' },
      { id: 'usetransition', title: 'useTransition', path: '/hooks/usetransition' },
      { id: 'usedeferredvalue', title: 'useDeferredValue', path: '/hooks/usedeferredvalue' },
      { id: 'useid', title: 'useId', path: '/hooks/useid' },
      { id: 'custom-hooks', title: 'Custom Hooks', path: '/hooks/custom-hooks' },
    ],
  },
  {
    id: 'component-patterns',
    title: '3. Component Patterns',
    topics: [
      { id: 'hoc', title: 'Higher-Order Components', path: '/component-patterns/hoc' },
      { id: 'render-props', title: 'Render Props', path: '/component-patterns/render-props' },
      { id: 'compound-components', title: 'Compound Components', path: '/component-patterns/compound-components' },
      { id: 'controlled-uncontrolled', title: 'Controlled vs Uncontrolled', path: '/component-patterns/controlled-uncontrolled' },
    ],
  },
  {
    id: 'state-management',
    title: '4. State Management',
    topics: [
      { id: 'context-api', title: 'Context API', path: '/state-management/context-api' },
      { id: 'redux-toolkit', title: 'Redux Toolkit', path: '/state-management/redux-toolkit' },
      { id: 'zustand', title: 'Zustand', path: '/state-management/zustand' },
    ],
  },
  {
    id: 'routing',
    title: '5. Routing',
    topics: [
      { id: 'react-router', title: 'React Router v6', path: '/routing/react-router' },
    ],
  },
  {
    id: 'forms',
    title: '6. Forms',
    topics: [
      { id: 'controlled-forms', title: 'Controlled Forms', path: '/forms/controlled-forms' },
      { id: 'uncontrolled-forms', title: 'Uncontrolled Forms', path: '/forms/uncontrolled-forms' },
      { id: 'react-hook-form', title: 'React Hook Form', path: '/forms/react-hook-form' },
      { id: 'formik', title: 'Formik', path: '/forms/formik' },
    ],
  },
  {
    id: 'styling',
    title: '7. Styling',
    topics: [
      { id: 'css-modules', title: 'CSS Modules', path: '/styling/css-modules' },
      { id: 'styled-components', title: 'Styled Components', path: '/styling/styled-components' },
      { id: 'tailwind', title: 'Tailwind CSS', path: '/styling/tailwind' },
    ],
  },
  {
    id: 'data-fetching',
    title: '8. Data Fetching',
    topics: [
      { id: 'fetch-api', title: 'Fetch API', path: '/data-fetching/fetch-api' },
      { id: 'axios', title: 'Axios', path: '/data-fetching/axios' },
      { id: 'tanstack-query', title: 'TanStack Query', path: '/data-fetching/tanstack-query' },
      { id: 'swr', title: 'SWR', path: '/data-fetching/swr' },
    ],
  },
  {
    id: 'performance',
    title: '9. Performance',
    topics: [
      { id: 'react-memo', title: 'React.memo', path: '/performance/react-memo' },
      { id: 'usememo-usecallback', title: 'useMemo & useCallback', path: '/performance/usememo-usecallback' },
      { id: 'code-splitting', title: 'Code Splitting', path: '/performance/code-splitting' },
      { id: 'lazy-loading', title: 'Lazy Loading', path: '/performance/lazy-loading' },
      { id: 'suspense', title: 'Suspense', path: '/performance/suspense' },
    ],
  },
  {
    id: 'testing',
    title: '10. Testing',
    topics: [
      { id: 'jest', title: 'Jest', path: '/testing/jest' },
      { id: 'react-testing-library', title: 'React Testing Library', path: '/testing/react-testing-library' },
      { id: 'vitest', title: 'Vitest', path: '/testing/vitest' },
      { id: 'e2e-and-mocking', title: 'API Mocking (MSW) & E2E', path: '/testing/e2e-and-mocking' },
    ],
  },
  {
    id: 'typescript',
    title: '11. TypeScript',
    topics: [
      { id: 'typescript-react', title: 'TypeScript with React', path: '/typescript/typescript-react' },
    ],
  },
  {
    id: 'error-handling',
    title: '12. Error Handling',
    topics: [
      { id: 'error-boundaries', title: 'Error Boundaries', path: '/error-handling/error-boundaries' },
    ],
  },
  {
    id: 'portals-refs',
    title: '13. Portals & Refs',
    topics: [
      { id: 'portals-and-refs', title: 'Portals and Refs', path: '/portals-refs/portals-and-refs' },
    ],
  },
  {
    id: 'patterns',
    title: '14. Patterns & Best Practices',
    topics: [
      { id: 'best-practices', title: 'React Best Practices', path: '/patterns/best-practices' },
    ],
  },
  {
    id: 'npm-packages',
    title: '15. NPM Packages',
    topics: [
      { id: 'react-icons', title: 'react-icons', path: '/npm-packages/react-icons' },
      { id: 'react-toastify', title: 'react-toastify', path: '/npm-packages/react-toastify' },
      { id: 'react-select', title: 'react-select', path: '/npm-packages/react-select' },
      { id: 'date-fns', title: 'date-fns', path: '/npm-packages/date-fns' },
      { id: 'framer-motion', title: 'Framer Motion', path: '/npm-packages/framer-motion' },
      { id: 'react-dnd', title: 'react-dnd', path: '/npm-packages/react-dnd' },
      { id: 'recharts', title: 'Recharts', path: '/npm-packages/recharts' },
      { id: 'react-table', title: 'React Table', path: '/npm-packages/react-table' },
    ],
  },
  {
    id: 'deployment',
    title: '16. Deployment',
    topics: [
      { id: 'deployment-optimization', title: 'Build & Deployment', path: '/deployment/deployment-optimization' },
    ],
  },
  {
    id: 'internals',
    title: '17. React Internals & Architecture',
    topics: [
      { id: 'virtual-dom-reconciliation', title: 'Virtual DOM & Reconciliation', path: '/internals/virtual-dom-reconciliation' },
      { id: 'fiber-and-batching', title: 'React Fiber, Batching & Events', path: '/internals/fiber-and-batching' },
      { id: 'class-lifecycle-mapping', title: 'Class Lifecycles → Hooks', path: '/internals/class-lifecycle-mapping' },
    ],
  },
  {
    id: 'react-19',
    title: '18. React 19 & Modern React',
    topics: [
      { id: 'react-19-features', title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features' },
      { id: 'server-components-ssr', title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr' },
    ],
  },
  {
    id: 'accessibility-security',
    title: '19. Accessibility & Security',
    topics: [
      { id: 'accessibility', title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility' },
      { id: 'security-and-auth', title: 'Security (XSS, CSRF) & Auth', path: '/accessibility-security/security-and-auth' },
    ],
  },
  {
    id: 'system-design',
    title: '20. Profiling & System Design',
    topics: [
      { id: 'profiling-virtualization', title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization' },
      { id: 'frontend-system-design', title: 'Frontend System Design', path: '/system-design/frontend-system-design' },
    ],
  },
  {
    id: 'interview-prep',
    title: '21. Interview Prep & Machine Coding',
    topics: [
      { id: 'tricky-bug-scenarios', title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios' },
      { id: 'machine-coding-challenges', title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges' },
      { id: 'interview-questions-bank', title: 'Curated Interview Q&A Bank', path: '/interview-prep/interview-questions-bank' },
    ],
  },
];

// Helper: get flat list of all topics with section info
export function getAllTopics() {
  return tableOfContents.flatMap(section =>
    section.topics.map(topic => ({ ...topic, sectionId: section.id, sectionTitle: section.title }))
  );
}

// Helper: get topic by path params
export function getTopicMeta(sectionSlug, topicSlug) {
  const section = tableOfContents.find(s => s.id === sectionSlug);
  if (!section) return null;
  const topic = section.topics.find(t => t.id === topicSlug);
  if (!topic) return null;
  return { ...topic, sectionId: section.id, sectionTitle: section.title };
}

// Helper: get prev/next topics
export function getAdjacentTopics(sectionSlug, topicSlug) {
  const all = getAllTopics();
  const idx = all.findIndex(t => t.sectionId === sectionSlug && t.id === topicSlug);
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
