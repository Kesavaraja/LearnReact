// Pros, Cons, and Overcoming Topics for every topic in tableOfContents.js (keyed by topic id)
export const topicProsCons = {
  // 1. Fundamentals
  jsx: {
    pros: [
      'Declarative HTML-like syntax makes UI structure easy to read and reason about.',
      'Full JavaScript expression power inside {} for dynamic rendering.',
      'Automatically escapes embedded values, preventing basic XSS injection.',
    ],
    cons: [
      'Requires a build/transpile step (Babel/Vite) before browsers can execute it.',
      'No built-in statement blocks (if/for) directly inside JSX—must use ternaries or .map().',
      'Does not sanitize dangerouslySetInnerHTML or javascript: URLs.',
    ],
    overcomeBy: [
      { title: 'Security (XSS, CSRF) & Auth', path: '/accessibility-security/security-and-auth', reason: 'Learn how to sanitize raw HTML with DOMPurify and validate URLs safely.' },
      { title: 'Components', path: '/fundamentals/components', reason: 'Break complex JSX trees into clean, reusable component abstractions.' },
    ],
  },
  components: {
    pros: [
      'Encapsulates markup, logic, and styling into reusable, composable building blocks.',
      'Makes large UIs easier to test and maintain independently.',
    ],
    cons: [
      'Over-splitting tiny components can create unnecessary indirection.',
      'Defining a component inside another component causes remounts and focus loss.',
    ],
    overcomeBy: [
      { title: 'Compound Components', path: '/component-patterns/compound-components', reason: 'Compose flexible, multi-part components without prop explosion.' },
      { title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios', reason: 'Avoid the component-inside-component remounting trap.' },
    ],
  },
  props: {
    pros: [
      'Unidirectional (top-down) data flow makes data changes predictable and easy to debug.',
      'Keeps components pure and decoupled from global state.',
    ],
    cons: [
      'Deeply nested trees suffer from prop drilling through intermediate components.',
      'Passing inline objects/functions as props can break child memoization.',
    ],
    overcomeBy: [
      { title: 'Context API', path: '/state-management/context-api', reason: 'Share data across deep trees without manual prop drilling.' },
      { title: 'React.memo', path: '/performance/react-memo', reason: 'Skip unnecessary child re-renders when props have not changed.' },
    ],
  },
  state: {
    pros: [
      'Drives reactive UI updates automatically when data changes.',
      'Keeps component-local UI data encapsulated.',
    ],
    cons: [
      'Mutating state objects/arrays in place fails to trigger re-renders.',
      'Lifting state too high causes wide, unnecessary subtree re-renders.',
    ],
    overcomeBy: [
      { title: 'useReducer', path: '/hooks/useReducer'.toLowerCase(), reason: 'Manage complex, multi-field state transitions cleanly.' },
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Share global state with fine-grained selectors instead of lifting state to the root.' },
    ],
  },
  events: {
    pros: [
      'Consistent cross-browser SyntheticEvent API with automatic root delegation.',
      'No manual addEventListener/removeEventListener boilerplate for JSX elements.',
    ],
    cons: [
      'Root delegation does not cover global window/document events (e.g., Escape key, resize).',
      'Frequent events (scroll, keyup) can trigger expensive re-renders if unthrottled.',
    ],
    overcomeBy: [
      { title: 'useEffect', path: '/hooks/useeffect', reason: 'Attach and clean up window/document listeners safely.' },
      { title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges', reason: 'Use debouncing and IntersectionObserver to avoid high-frequency event lag.' },
    ],
  },

  // 2. Hooks
  usestate: {
    pros: [
      'Simple, minimal API for local component state.',
      'Supports lazy initialization (() => compute()) for expensive initial values.',
    ],
    cons: [
      'Becomes unwieldy when multiple state variables depend on each other.',
      'Non-functional updates (setCount(count + 1)) can suffer from stale closures in batching/async.',
    ],
    overcomeBy: [
      { title: 'useReducer', path: '/hooks/usereducer', reason: 'Centralize related state transitions in a single pure reducer function.' },
      { title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios', reason: 'Master functional updaters (prev => prev + 1) to avoid stale state.' },
    ],
  },
  useeffect: {
    pros: [
      'Synchronizes components with external systems (APIs, timers, DOM, WebSockets).',
      'Built-in cleanup function prevents memory leaks on re-run or unmount.',
    ],
    cons: [
      'Overused for derived state or event logic, causing extra render passes.',
      'Missing dependencies cause stale closures; unstable deps cause infinite loops.',
      'Runs after browser paint, which can cause layout flicker for DOM measurements.',
    ],
    overcomeBy: [
      { title: 'useLayoutEffect & Timing', path: '/hooks/uselayouteffect', reason: 'Run DOM measurements synchronously before paint to eliminate flicker.' },
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Replace raw fetch-in-useEffect with caching, deduplication, and race-condition handling.' },
    ],
  },
  usecontext: {
    pros: [
      'Built into React—zero extra dependencies needed to avoid prop drilling.',
      'Ideal for low-frequency global values like theme, locale, or auth user.',
    ],
    cons: [
      'Every consumer re-renders whenever any part of the context value changes.',
      'No built-in selector support.',
    ],
    overcomeBy: [
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Subscribe to fine-grained state slices so unrelated components never re-render.' },
      { title: 'Redux Toolkit', path: '/state-management/redux-toolkit', reason: 'Use memoized selectors and structured slices for large, frequently updated state.' },
    ],
  },
  usereducer: {
    pros: [
      'Predictable, testable state transitions via pure (state, action) => nextState functions.',
      'Dispatch function identity is stable and safe to pass down without useCallback.',
    ],
    cons: [
      'More boilerplate (action types, switch statements) for simple toggles or inputs.',
      'Still local to one component unless paired with Context.',
    ],
    overcomeBy: [
      { title: 'useState', path: '/hooks/usestate', reason: 'Use simpler useState for independent primitive values.' },
      { title: 'Context API', path: '/state-management/context-api', reason: 'Combine useReducer with Context to share dispatch across a feature subtree.' },
    ],
  },
  usememo: {
    pros: [
      'Caches expensive calculations across renders when dependencies are unchanged.',
      'Preserves object/array reference identity for memoized children.',
    ],
    cons: [
      'Adds memory and dependency-comparison overhead—counterproductive for cheap calculations.',
      'Manual dependency arrays are easy to misconfigure.',
    ],
    overcomeBy: [
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'The React Compiler automates memoization at build time.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Profile first and fix state colocation before adding manual memoization.' },
    ],
  },
  usecallback: {
    pros: [
      'Stabilizes function references passed to React.memo children or effect dependencies.',
      'Prevents unnecessary re-subscriptions in child effects.',
    ],
    cons: [
      'Useless on its own unless the child is wrapped in React.memo or the fn is in a dep array.',
      'Can clutter code with dependency boilerplate.',
    ],
    overcomeBy: [
      { title: 'React.memo', path: '/performance/react-memo', reason: 'Pair useCallback with React.memo so stable callbacks actually skip child renders.' },
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'React Compiler automatically memoizes event handlers.' },
    ],
  },
  useref: {
    pros: [
      'Stores mutable values (timers, previous values, DOM nodes) without triggering re-renders.',
      'Persists across the entire lifetime of the component.',
    ],
    cons: [
      'Mutating ref.current does not update the UI—not suitable for display state.',
      'Reading/writing refs during render breaks React purity.',
    ],
    overcomeBy: [
      { title: 'useState', path: '/hooks/usestate', reason: 'Use state whenever a value change should be reflected in the rendered UI.' },
      { title: 'Portals and Refs', path: '/portals-refs/portals-and-refs', reason: 'Use useImperativeHandle to expose only safe, controlled methods via refs.' },
    ],
  },
  uselayouteffect: {
    pros: [
      'Runs synchronously before browser paint, preventing visual layout flicker.',
      'Ideal for measuring DOM dimensions (getBoundingClientRect) and positioning tooltips.',
    ],
    cons: [
      'Blocks visual painting until it finishes—slow code hurts responsiveness (INP).',
      'Logs warnings during SSR because there is no DOM on the server.',
    ],
    overcomeBy: [
      { title: 'useEffect', path: '/hooks/useeffect', reason: 'Default to asynchronous useEffect for data fetching, subscriptions, and logging.' },
      { title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr', reason: 'Understand SSR boundaries and avoid running DOM-measurement hooks on the server.' },
    ],
  },
  usesyncexternalstore: {
    pros: [
      'Prevents visual tearing when reading external stores in concurrent React.',
      'Provides getServerSnapshot for clean SSR hydration.',
    ],
    cons: [
      'Requires getSnapshot to return cached immutable references (easy to cause infinite loops if not careful).',
      'Lower-level API mostly needed by library authors or browser-API hooks.',
    ],
    overcomeBy: [
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Use Zustand for app state—it uses useSyncExternalStore under the hood safely.' },
      { title: 'Custom Hooks', path: '/hooks/custom-hooks', reason: 'Wrap external subscriptions into clean, reusable custom hooks.' },
    ],
  },
  usetransition: {
    pros: [
      'Keeps typing and clicks responsive by marking heavy state updates as non-urgent.',
      'Provides an isPending boolean for inline loading indicators without Suspense fallbacks.',
    ],
    cons: [
      'Triggers an extra render pass (urgent render first, then background transition).',
      'Only wraps state updates, not controlled input values themselves.',
    ],
    overcomeBy: [
      { title: 'useDeferredValue', path: '/hooks/usedeferredvalue', reason: 'Use when you receive a value as a prop and do not control the setState call.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Combine with virtualization if the list itself is too large for the DOM.' },
    ],
  },
  usedeferredvalue: {
    pros: [
      'Defers expensive child re-renders when you only have a prop/value (not setState).',
      'Automatically adapts to the user\'s device speed (unlike fixed debounce timers).',
    ],
    cons: [
      'Does NOT reduce network API calls like debouncing does.',
      'Requires child components to be memoized (React.memo) to actually skip work.',
    ],
    overcomeBy: [
      { title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges', reason: 'Use useDebounce + AbortController when you want to reduce network requests.' },
      { title: 'React.memo', path: '/performance/react-memo', reason: 'Memoize the heavy child receiving the deferred value.' },
    ],
  },
  useid: {
    pros: [
      'Generates deterministic, unique IDs that match across SSR and client hydration.',
      'Safe when rendering multiple instances of a component on the same page.',
    ],
    cons: [
      'Not meant for list item keys (which should come from stable data IDs).',
      'Contains colons (e.g., :r1:) which are invalid in unescaped CSS querySelector calls.',
    ],
    overcomeBy: [
      { title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Pair useId with htmlFor, aria-labelledby, and aria-describedby.' },
      { title: 'Virtual DOM & Reconciliation', path: '/internals/virtual-dom-reconciliation', reason: 'Use stable database IDs—not useId—for list keys.' },
    ],
  },
  'custom-hooks': {
    pros: [
      'Extracts and shares stateful logic cleanly without wrapper hell.',
      'Each component calling the hook gets its own isolated state.',
    ],
    cons: [
      'Does NOT share state between components (only shares logic).',
      'Poorly abstracted hooks can hide excessive effects or re-renders.',
    ],
    overcomeBy: [
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Use a store when multiple components need to share the exact same state instance.' },
      { title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges', reason: 'Practice writing interview-grade custom hooks like useDebounce and useOnClickOutside.' },
    ],
  },

  // 3. Component Patterns
  hoc: {
    pros: [
      'Reuses cross-cutting behavior (auth guards, logging) across existing components.',
      'Works with both legacy Class and Function components.',
    ],
    cons: [
      'Creates "wrapper hell" in React DevTools and can cause prop name collisions.',
      'Static methods and refs are not forwarded automatically.',
    ],
    overcomeBy: [
      { title: 'Custom Hooks', path: '/hooks/custom-hooks', reason: 'Replace most HOCs with flat, composable custom hooks.' },
      { title: 'Compound Components', path: '/component-patterns/compound-components', reason: 'Share implicit UI state cleanly without wrapping components.' },
    ],
  },
  'render-props': {
    pros: [
      'Gives the caller full control over how data/state is rendered.',
      'Explicitly shows which props/data flow into the render callback.',
    ],
    cons: [
      'Deeply nested render callbacks create ugly indentation ("callback hell").',
      'Inline render functions create new references on every render.',
    ],
    overcomeBy: [
      { title: 'Custom Hooks', path: '/hooks/custom-hooks', reason: 'Move stateful logic into a hook and render directly in JSX.' },
      { title: 'Compound Components', path: '/component-patterns/compound-components', reason: 'Use declarative sub-components instead of nested render functions.' },
    ],
  },
  'compound-components': {
    pros: [
      'Clean, declarative API (like <Select><Select.Option /></Select>) without prop explosion.',
      'Callers can reorder or wrap sub-components freely.',
    ],
    cons: [
      'Relies on internal Context, which adds slight setup boilerplate.',
      'Sub-components fail if rendered outside their parent Provider without a guard.',
    ],
    overcomeBy: [
      { title: 'Context API', path: '/state-management/context-api', reason: 'Understand Context best practices and custom hook guards (if (!ctx) throw...).' },
      { title: 'Frontend System Design', path: '/system-design/frontend-system-design', reason: 'Apply headless compound patterns to scalable design systems.' },
    ],
  },
  'controlled-uncontrolled': {
    pros: [
      'Controlled gives instant validation & single source of truth; Uncontrolled minimizes re-renders.',
      'Understanding both lets you choose the right tool for each form.',
    ],
    cons: [
      'Switching an input between undefined and a string triggers a React warning.',
      'Controlled forms can lag on huge forms with 50+ fields.',
    ],
    overcomeBy: [
      { title: 'React Hook Form', path: '/forms/react-hook-form', reason: 'Get uncontrolled performance with controlled-level validation ergonomics.' },
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'Use native Form Actions + useActionState for progressive forms.' },
    ],
  },

  // 4. State Management
  'context-api': {
    pros: [
      'Built into React—zero bundle overhead and no third-party lock-in.',
      'Eliminates prop drilling for app-wide settings (theme, auth, i18n).',
    ],
    cons: [
      'Re-renders ALL consumers on any value change (no selector support).',
      'Not optimized for high-frequency updates like animations or large stores.',
    ],
    overcomeBy: [
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Use selector-based subscriptions to re-render only affected components.' },
      { title: 'Redux Toolkit', path: '/state-management/redux-toolkit', reason: 'Scale complex state with Redux DevTools, middleware, and RTK slices.' },
    ],
  },
  'redux-toolkit': {
    pros: [
      'Predictable unidirectional architecture with time-travel DevTools debugging.',
      'Immer built-in lets you write clean "mutating" syntax safely.',
    ],
    cons: [
      'Heavier boilerplate and mental overhead than Zustand for small/medium apps.',
      'Often misused for server API caching where specialized tools shine.',
    ],
    overcomeBy: [
      { title: 'Zustand', path: '/state-management/zustand', reason: 'Choose Zustand when you want minimal boilerplate for client state.' },
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Offload server API caching, pagination, and background sync from Redux.' },
    ],
  },
  zustand: {
    pros: [
      'Tiny bundle (~1KB), zero Provider wrapper needed, and minimal boilerplate.',
      'Built-in selector support prevents unnecessary re-renders.',
    ],
    cons: [
      'Less opinionated structure—large teams must enforce store conventions themselves.',
      'Not a replacement for server-state caching (stale time, retries, deduplication).',
    ],
    overcomeBy: [
      { title: 'Redux Toolkit', path: '/state-management/redux-toolkit', reason: 'Use RTK if a large team needs strict structure and rich action middleware.' },
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Pair Zustand (client UI state) with TanStack Query (server state).' },
    ],
  },

  // 5. Routing
  'react-router': {
    pros: [
      'Nested routes with <Outlet />, loaders, and URL searchParams support.',
      'Client-side navigation feels instant without full page reloads.',
    ],
    cons: [
      'Static hosts (like GitHub Pages) return 404 on deep-link refresh without a fallback.',
      'Client-only routing ships JS before content renders (weaker SEO than SSR).',
    ],
    overcomeBy: [
      { title: 'Build & Deployment', path: '/deployment/deployment-optimization', reason: 'Configure 404.html / rewrite rules so deep links work on static hosts.' },
      { title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr', reason: 'Use SSR/framework routing when SEO and initial HTML speed matter.' },
    ],
  },

  // 6. Forms
  'controlled-forms': {
    pros: [
      'Immediate per-keystroke validation, formatting, and conditional field logic.',
      'React state is always the single source of truth.',
    ],
    cons: [
      'Re-renders the form component on every keystroke.',
      'Verbose value/onChange wiring for large forms.',
    ],
    overcomeBy: [
      { title: 'React Hook Form', path: '/forms/react-hook-form', reason: 'Isolate re-renders using uncontrolled refs while keeping easy validation.' },
      { title: 'Uncontrolled Forms', path: '/forms/uncontrolled-forms', reason: 'Use FormData for simple submit-only forms with zero re-renders.' },
    ],
  },
  'uncontrolled-forms': {
    pros: [
      'Zero re-renders while typing; works natively with browser FormData.',
      'Minimal React code—great for simple login or search forms.',
    ],
    cons: [
      'Harder to implement instant character-by-character formatting or dynamic field disabling.',
      'Requires refs or FormData parsing on submit.',
    ],
    overcomeBy: [
      { title: 'React Hook Form', path: '/forms/react-hook-form', reason: 'Get ref-based performance plus schema validation (Zod/Yup) and error state.' },
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'Pair FormData with React 19 Form Actions and useActionState.' },
    ],
  },
  'react-hook-form': {
    pros: [
      'Minimal re-renders via uncontrolled refs + seamless Zod/Yup schema validation.',
      'Tiny bundle size with zero external dependencies.',
    ],
    cons: [
      'Calling watch() at the top level can re-introduce full-form re-renders.',
      'Third-party UI inputs require <Controller />.',
    ],
    overcomeBy: [
      { title: 'Controlled Forms', path: '/forms/controlled-forms', reason: 'Use simple controlled state for tiny 1-2 field inputs without adding a library.' },
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'Consider built-in useActionState for server-backed form submissions.' },
    ],
  },
  formik: {
    pros: [
      'Mature, familiar controlled-form API with Yup integration.',
      'Handles touched/dirty/error state out of the box.',
    ],
    cons: [
      'Re-renders on every keystroke (controlled under the hood), slower on large forms.',
      'Slower maintenance pace compared to React Hook Form.',
    ],
    overcomeBy: [
      { title: 'React Hook Form', path: '/forms/react-hook-form', reason: 'Migrate to React Hook Form for better performance and active ecosystem support.' },
    ],
  },

  // 7. Styling
  'css-modules': {
    pros: [
      'Zero runtime overhead—compiled to static CSS with locally scoped class names.',
      'Standard CSS syntax with full Vite/bundler support.',
    ],
    cons: [
      'Dynamic styling based on JS props requires toggling classes or CSS variables.',
      'No built-in design tokens unless paired with CSS custom properties.',
    ],
    overcomeBy: [
      { title: 'Tailwind CSS', path: '/styling/tailwind', reason: 'Speed up UI development with utility classes and consistent design tokens.' },
      { title: 'Styled Components', path: '/styling/styled-components', reason: 'Use CSS-in-JS when you need rich prop-driven dynamic styling.' },
    ],
  },
  'styled-components': {
    pros: [
      'Dynamic styling directly from React props + built-in ThemeProvider.',
      'Automatic vendor prefixing and scoped styles.',
    ],
    cons: [
      'Runtime CSS injection overhead hurts performance and complicates React Server Components.',
      'Larger bundle size than zero-runtime CSS solutions.',
    ],
    overcomeBy: [
      { title: 'CSS Modules', path: '/styling/css-modules', reason: 'Eliminate runtime CSS overhead with static, scoped stylesheets.' },
      { title: 'Tailwind CSS', path: '/styling/tailwind', reason: 'Zero-runtime utility CSS compatible with React Server Components.' },
    ],
  },
  tailwind: {
    pros: [
      'Extremely fast UI iteration with purged, tiny production CSS.',
      'Zero runtime JS cost—works seamlessly with React Server Components.',
    ],
    cons: [
      'Long className strings can clutter JSX without component extraction.',
      'Learning curve for utility naming conventions.',
    ],
    overcomeBy: [
      { title: 'Components', path: '/fundamentals/components', reason: 'Extract repeated utility combinations into clean reusable React components.' },
      { title: 'CSS Modules', path: '/styling/css-modules', reason: 'Use CSS Modules for complex custom animations or traditional stylesheets.' },
    ],
  },

  // 8. Data Fetching
  'fetch-api': {
    pros: [
      'Built into every browser—zero bundle size.',
      'Supports AbortController natively for request cancellation.',
    ],
    cons: [
      'Does not reject on HTTP 4xx/5xx errors (must check res.ok manually).',
      'No built-in caching, retries, deduplication, or loading/error state.',
    ],
    overcomeBy: [
      { title: 'Axios', path: '/data-fetching/axios', reason: 'Get automatic JSON parsing, error rejection on 4xx/5xx, and request interceptors.' },
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Add caching, background refetching, retries, and loading states.' },
    ],
  },
  axios: {
    pros: [
      'Interceptors make auth token attachment and refresh logic clean.',
      'Automatically rejects HTTP 4xx/5xx responses and parses JSON.',
    ],
    cons: [
      'Adds extra KB compared to native fetch.',
      'Still does not manage React caching, deduplication, or stale data.',
    ],
    overcomeBy: [
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Use Axios as the fetcher inside TanStack Query for full cache & state management.' },
      { title: 'Fetch API', path: '/data-fetching/fetch-api', reason: 'Use native fetch when bundle size is critical and interceptors are unneeded.' },
    ],
  },
  'tanstack-query': {
    pros: [
      'Eliminates 80% of boilerplate: caching, deduplication, retries, pagination, optimistic UI.',
      'Separates server state cleanly from client UI state.',
    ],
    cons: [
      'Adds learning curve (query keys, staleTime vs gcTime, invalidation).',
      'Overkill for a static site with 1-2 one-off fetches.',
    ],
    overcomeBy: [
      { title: 'SWR', path: '/data-fetching/swr', reason: 'Use SWR for a lighter, simpler stale-while-revalidate API.' },
      { title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr', reason: 'Fetch directly in Server Components when using Next.js App Router.' },
    ],
  },
  swr: {
    pros: [
      'Lightweight API with automatic revalidation on focus and network reconnect.',
      'Minimal setup for standard GET-heavy dashboards.',
    ],
    cons: [
      'Fewer advanced mutation/cache-devtools features than TanStack Query.',
    ],
    overcomeBy: [
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Upgrade to TanStack Query for complex mutations, infinite queries, and DevTools.' },
    ],
  },

  // 9. Performance
  'react-memo': {
    pros: [
      'Prevents pure child components from re-rendering when parent state changes.',
      'Simple wrapper for expensive leaf components.',
    ],
    cons: [
      'Useless if parent passes unstable inline objects/functions as props.',
      'Shallow prop comparison has a small cost on every render.',
    ],
    overcomeBy: [
      { title: 'useMemo & useCallback', path: '/performance/usememo-usecallback', reason: 'Stabilize object and function props passed to memoized children.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Profile first and use state colocation instead of blind memoization.' },
    ],
  },
  'usememo-usecallback': {
    pros: [
      'Stabilizes references for React.memo and useEffect dependency arrays.',
      'Avoids recomputing heavy derivations on unrelated renders.',
    ],
    cons: [
      'Overuse makes code harder to read and can hurt performance on cheap operations.',
    ],
    overcomeBy: [
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'React Compiler automates this memoization at build time.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Measure with React DevTools Profiler before optimizing.' },
    ],
  },
  'code-splitting': {
    pros: [
      'Shrinks initial JS bundle, speeding up First Contentful Paint and LCP.',
      'Loads heavy routes/charts only when the user visits them.',
    ],
    cons: [
      'Navigating to a split route for the first time introduces a brief network delay.',
      'Splitting too finely creates many tiny HTTP requests.',
    ],
    overcomeBy: [
      { title: 'Suspense', path: '/performance/suspense', reason: 'Show smooth loading fallbacks while split chunks download.' },
      { title: 'Lazy Loading', path: '/performance/lazy-loading', reason: 'Prefetch likely next routes on hover/idle to eliminate navigation delay.' },
    ],
  },
  'lazy-loading': {
    pros: [
      'Defers heavy components, images, and libraries until needed.',
      'Improves initial page load metrics and bandwidth usage.',
    ],
    cons: [
      'Images without explicit width/height cause Cumulative Layout Shift (CLS).',
      'Requires Error Boundaries in case a chunk fails to load offline.',
    ],
    overcomeBy: [
      { title: 'Error Boundaries', path: '/error-handling/error-boundaries', reason: 'Catch chunk-load failures gracefully with a retry UI.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Prevent CLS by reserving image dimensions and skeletons.' },
    ],
  },
  suspense: {
    pros: [
      'Declarative loading states instead of manual isLoading booleans everywhere.',
      'Enables Streaming SSR and clean coordination with React.lazy and use().',
    ],
    cons: [
      'Does not catch errors on its own (failed promises bubble up).',
      'Can cause jarring spinner flashes if not paired with startTransition.',
    ],
    overcomeBy: [
      { title: 'Error Boundaries', path: '/error-handling/error-boundaries', reason: 'Wrap Suspense in an Error Boundary to handle rejected promises.' },
      { title: 'useTransition', path: '/hooks/usetransition', reason: 'Keep existing UI visible during transitions instead of flashing fallbacks.' },
    ],
  },

  // 10. Testing
  jest: {
    pros: [
      'Battle-tested, all-in-one test runner with built-in mocking and coverage.',
      'Massive ecosystem and familiar in legacy/CRA codebases.',
    ],
    cons: [
      'Slower startup and ESM/TypeScript config friction in modern Vite projects.',
    ],
    overcomeBy: [
      { title: 'Vitest', path: '/testing/vitest', reason: 'Get Jest-compatible APIs with native Vite ESM speed.' },
      { title: 'API Mocking (MSW) & E2E', path: '/testing/e2e-and-mocking', reason: 'Avoid brittle fetch mocks by using MSW at the network layer.' },
    ],
  },
  'react-testing-library': {
    pros: [
      'Tests components the way real users interact (roles, labels, text).',
      'Resilient to internal state or CSS refactors.',
    ],
    cons: [
      'Runs in jsdom—does not test real browser layout, CSS visibility, or navigation.',
    ],
    overcomeBy: [
      { title: 'API Mocking (MSW) & E2E', path: '/testing/e2e-and-mocking', reason: 'Pair RTL + MSW with Playwright for real-browser E2E coverage.' },
      { title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Write semantic HTML so getByRole/getByLabel queries work naturally.' },
    ],
  },
  vitest: {
    pros: [
      'Blazing-fast HMR-powered test runner sharing your vite.config.js.',
      'Native ESM and TypeScript support out of the box.',
    ],
    cons: [
      'Like Jest, unit/integration tests run in jsdom rather than a real browser engine.',
    ],
    overcomeBy: [
      { title: 'API Mocking (MSW) & E2E', path: '/testing/e2e-and-mocking', reason: 'Add Playwright E2E tests for full multi-page browser flows.' },
    ],
  },
  'e2e-and-mocking': {
    pros: [
      'MSW tests real fetch/React Query code; Playwright verifies real browser behavior.',
      'Catches routing, auth cookie, and layout bugs unit tests miss.',
    ],
    cons: [
      'E2E suites are slower and more resource-intensive in CI than unit tests.',
    ],
    overcomeBy: [
      { title: 'React Testing Library', path: '/testing/react-testing-library', reason: 'Cover edge cases quickly with RTL + MSW integration tests, reserving E2E for critical flows.' },
    ],
  },

  // 11. TypeScript
  'typescript-react': {
    pros: [
      'Catches prop typos, null/undefined bugs, and invalid event types at compile time.',
      'Self-documenting component APIs with superior IDE autocomplete.',
    ],
    cons: [
      'Initial learning curve with generics, event types, and ReactNode vs ReactElement.',
      'Strict types can slow down rapid prototyping if over-engineered.',
    ],
    overcomeBy: [
      { title: 'React Best Practices', path: '/patterns/best-practices', reason: 'Keep component props focused and simple so TypeScript inference stays effortless.' },
    ],
  },

  // 12. Error Handling
  'error-boundaries': {
    pros: [
      'Prevents one crashing widget from white-screening the entire React app.',
      'Provides clean fallback UIs and error logging hooks (componentDidCatch).',
    ],
    cons: [
      'Still requires a Class component (or react-error-boundary).',
      'Does NOT catch errors in event handlers, setTimeout, or async promises.',
    ],
    overcomeBy: [
      { title: 'TanStack Query', path: '/data-fetching/tanstack-query', reason: 'Handle async API errors declaratively with isError/error states.' },
      { title: 'Frontend System Design', path: '/system-design/frontend-system-design', reason: 'Place granular Error Boundaries around independent widgets.' },
    ],
  },

  // 13. Portals & Refs
  'portals-and-refs': {
    pros: [
      'Portals escape parent overflow:hidden and z-index stacking contexts for modals/tooltips.',
      'React event bubbling still works through the React tree, not the DOM tree.',
    ],
    cons: [
      'Modals still require manual focus trapping, Escape handling, and ARIA attributes.',
      'forwardRef was verbose prior to React 19.',
    ],
    overcomeBy: [
      { title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Make Portals truly accessible with focus restoration and aria-modal.' },
      { title: 'React 19 Hooks, ref & Compiler', path: '/react-19/react-19-features', reason: 'Pass ref directly as a regular prop in React 19 without forwardRef.' },
    ],
  },

  // 14. Patterns & Best Practices
  'best-practices': {
    pros: [
      'Prevents common anti-patterns (derived state in effects, index keys, prop drilling).',
      'Makes codebases easier to onboard and scale.',
    ],
    cons: [
      'Guidelines can be misapplied dogmatically without profiling or context.',
    ],
    overcomeBy: [
      { title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios', reason: 'See concrete examples of what breaks when best practices are ignored.' },
    ],
  },

  // 15. NPM Packages
  'react-icons': {
    pros: ['Huge icon catalog with tree-shaking per icon import.'],
    cons: ['Decorative icons can confuse screen readers if not hidden from the accessibility tree.'],
    overcomeBy: [{ title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Add aria-hidden="true" on icons and aria-label on icon buttons.' }],
  },
  'react-toastify': {
    pros: ['Zero-setup toast notifications with auto-dismiss and promise helpers.'],
    cons: ['Adds global CSS/bundle weight and can be tricky to customize for strict design systems.'],
    overcomeBy: [{ title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Build lightweight custom toasts using aria-live="polite" and Portals.' }],
  },
  'react-select': {
    pros: ['Feature-rich searchable, multi-select, and async dropdowns out of the box.'],
    cons: ['Heavier bundle and custom styling API compared to native <select> or headless primitives.'],
    overcomeBy: [{ title: 'React Hook Form', path: '/forms/react-hook-form', reason: 'Integrate react-select cleanly using <Controller />.' }],
  },
  'date-fns': {
    pros: ['Immutable, tree-shakeable, functional date utilities—much smaller than Moment.js.'],
    cons: ['Timezone formatting requires @date-fns/tz or Intl APIs.'],
    overcomeBy: [{ title: 'Build & Deployment', path: '/deployment/deployment-optimization', reason: 'Audit bundle impact with rollup-plugin-visualizer.' }],
  },
  'framer-motion': {
    pros: ['Declarative spring physics, layout animations, and AnimatePresence exit animations.'],
    cons: ['Can add ~30-50KB gzipped to your initial bundle if imported everywhere.'],
    overcomeBy: [{ title: 'Code Splitting', path: '/performance/code-splitting', reason: 'Lazy-load animation-heavy views or use LazyMotion.' }],
  },
  'react-dnd': {
    pros: ['Powerful, customizable HTML5 & touch drag-and-drop backend architecture.'],
    cons: ['Verbose boilerplate and poor keyboard accessibility without extra work.'],
    overcomeBy: [{ title: 'Accessibility (a11y)', path: '/accessibility-security/accessibility', reason: 'Always provide keyboard alternatives alongside drag-and-drop.' }],
  },
  recharts: {
    pros: ['Composable React-native SVG chart components with responsive containers.'],
    cons: ['SVG DOM nodes can lag when plotting tens of thousands of data points.'],
    overcomeBy: [{ title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Downsample large datasets or use Canvas-based charting for 10k+ points.' }],
  },
  'react-table': {
    pros: ['Headless TanStack Table gives 100% UI control with sorting, filtering, and pagination.'],
    cons: ['Rendering thousands of rows in the DOM still freezes the browser without windowing.'],
    overcomeBy: [{ title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Pair TanStack Table with @tanstack/react-virtual for 50k+ rows.' }],
  },

  // 16. Deployment
  'deployment-optimization': {
    pros: [
      'Automated CI/CD builds, tree-shaking, and SPA fallbacks make production deploys reliable.',
      'Bundle analysis catches accidental bloat early.',
    ],
    cons: [
      'Static CSR builds still ship an empty HTML shell before JS loads (slower initial LCP & SEO).',
    ],
    overcomeBy: [
      { title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr', reason: 'Adopt SSR/SSG when SEO and instant first-paint HTML are top priorities.' },
    ],
  },

  // 17. React Internals & Architecture
  'virtual-dom-reconciliation': {
    pros: [
      'O(n) heuristic diffing lets you write declarative UI without manual DOM surgery.',
      'Key-based reconciliation gives predictable control over component state resets.',
    ],
    cons: [
      'Diffing very large trees on every keystroke still consumes CPU if not structured well.',
    ],
    overcomeBy: [
      { title: 'React Fiber, Batching & Events', path: '/internals/fiber-and-batching', reason: 'Understand how Fiber prioritizes and interrupts expensive reconciliation work.' },
      { title: 'Profiling, Virtualization & Web Vitals', path: '/system-design/profiling-virtualization', reason: 'Virtualize large lists so VDOM diffing stays tiny.' },
    ],
  },
  'fiber-and-batching': {
    pros: [
      'Interruptible rendering and automatic batching keep UIs responsive under load.',
      'Clear separation of Render (pure) vs Commit (DOM) phases.',
    ],
    cons: [
      'Impure render logic breaks when Fiber pauses/restarts renders or StrictMode double-invokes.',
    ],
    overcomeBy: [
      { title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios', reason: 'Practice spotting impure renders and batching surprises.' },
      { title: 'useTransition', path: '/hooks/usetransition', reason: 'Leverage Fiber priority lanes directly in your components.' },
    ],
  },
  'class-lifecycle-mapping': {
    pros: [
      'Helps maintain legacy React codebases and implement Error Boundaries.',
      'Clarifies how Hooks map to mount, update, and unmount phases.',
    ],
    cons: [
      'Class components split related logic across multiple lifecycle methods and have verbose `this` binding.',
    ],
    overcomeBy: [
      { title: 'useEffect', path: '/hooks/useeffect', reason: 'Co-locate setup and cleanup logic per concern in function components.' },
      { title: 'Custom Hooks', path: '/hooks/custom-hooks', reason: 'Share stateful logic cleanly without mixins or HOCs.' },
    ],
  },

  // 18. React 19 & Modern React
  'react-19-features': {
    pros: [
      'Eliminates forwardRef boilerplate, simplifies form pending/error states, and adds optimistic UI.',
      'React Compiler reduces manual useMemo/useCallback clutter.',
    ],
    cons: [
      'Some older third-party libraries and tutorials still target React 18 patterns.',
    ],
    overcomeBy: [
      { title: 'SSR, Hydration & Server Components', path: '/react-19/server-components-ssr', reason: 'Combine React 19 Actions and use() with Server Components for full-stack React.' },
    ],
  },
  'server-components-ssr': {
    pros: [
      'Faster initial paint, strong SEO, and zero client bundle size for Server Components.',
      'Streaming Suspense prevents slow queries from blocking the whole page.',
    ],
    cons: [
      'Adds server infrastructure complexity and strict "use client" boundary / hydration rules.',
    ],
    overcomeBy: [
      { title: 'useId', path: '/hooks/useid', reason: 'Generate hydration-safe IDs across server and client.' },
      { title: 'useSyncExternalStore', path: '/hooks/usesyncexternalstore', reason: 'Use getServerSnapshot to safely read browser stores in SSR.' },
    ],
  },

  // 19. Accessibility & Security
  accessibility: {
    pros: [
      'Makes your app usable by keyboard and screen-reader users, and improves SEO and RTL testability.',
    ],
    cons: [
      'Custom widgets (modals, tabs, comboboxes) require careful focus management and ARIA.',
    ],
    overcomeBy: [
      { title: 'React Testing Library', path: '/testing/react-testing-library', reason: 'Verify accessible roles and labels automatically in your test suite.' },
      { title: 'Frontend System Design', path: '/system-design/frontend-system-design', reason: 'Use headless accessible UI primitives in your design system.' },
    ],
  },
  'security-and-auth': {
    pros: [
      'Protects users from XSS script injection, CSRF, and token theft.',
    ],
    cons: [
      'Client-side route guards alone can be bypassed if the backend does not enforce auth.',
    ],
    overcomeBy: [
      { title: 'API Mocking (MSW) & E2E', path: '/testing/e2e-and-mocking', reason: 'Test 401/403 auth flows and token refresh end-to-end.' },
    ],
  },

  // 20. Profiling & System Design
  'profiling-virtualization': {
    pros: [
      'Pinpoints exact render bottlenecks and scales 50k+ row lists smoothly.',
      'Directly improves Core Web Vitals (INP, LCP, CLS).',
    ],
    cons: [
      'Virtualization adds layout complexity for variable-height rows and Ctrl+F browser search.',
    ],
    overcomeBy: [
      { title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges', reason: 'Practice Infinite Scroll as an alternative when loading paginated feeds.' },
    ],
  },
  'frontend-system-design': {
    pros: [
      'Gives you a repeatable RADIO framework to structure senior architecture interviews.',
      'Prevents over-engineering by matching each state type to the right tool.',
    ],
    cons: [
      'Trade-offs depend heavily on team size, traffic, and SEO needs—no one-size-fits-all.',
    ],
    overcomeBy: [
      { title: 'Curated Interview Q&A Bank', path: '/interview-prep/interview-questions-bank', reason: 'Review concise trade-off answers for common architecture questions.' },
    ],
  },

  // 21. Interview Prep & Machine Coding
  'tricky-bug-scenarios': {
    pros: [
      'Sharpens your mental model of closures, batching, reconciliation, and StrictMode.',
      'Directly prepares you for "Find the bug" and output-prediction rounds.',
    ],
    cons: [
      'Recognizing bugs passively is easier than writing clean code under time pressure.',
    ],
    overcomeBy: [
      { title: 'Machine Coding Challenges', path: '/interview-prep/machine-coding-challenges', reason: 'Apply these bug-free patterns while building real widgets from scratch.' },
    ],
  },
  'machine-coding-challenges': {
    pros: [
      'Builds muscle memory for the most common 45-minute React live coding prompts.',
    ],
    cons: [
      'Reading solutions is not enough—you must time yourself coding them without hints.',
    ],
    overcomeBy: [
      { title: 'Curated Interview Q&A Bank', path: '/interview-prep/interview-questions-bank', reason: 'Pair live coding practice with crisp verbal explanations of your trade-offs.' },
    ],
  },
  'interview-questions-bank': {
    pros: [
      'Fast, high-signal revision sheet organized by Junior, Mid, and Senior expectations.',
    ],
    cons: [
      'Memorized answers fall apart if interviewers ask follow-up "Why?" or debugging questions.',
    ],
    overcomeBy: [
      { title: 'React Fiber, Batching & Events', path: '/internals/fiber-and-batching', reason: 'Deepen your "why" with React internals and architecture.' },
      { title: 'Tricky Bugs & Output Prediction', path: '/interview-prep/tricky-bug-scenarios', reason: 'Test your understanding on real code-level traps.' },
    ],
  },
};
