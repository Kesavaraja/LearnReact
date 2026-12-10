const topic = {
  id: 'code-splitting',
  title: 'Code Splitting',
  section: 'performance',
  sectionTitle: 'Performance Optimization',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'Code splitting is a technique that breaks your JavaScript bundle into smaller chunks that are loaded on demand. Instead of sending one massive bundle to the browser when the user visits your site, you load only the code needed for the current page or feature. This reduces the initial load time significantly, especially for large applications. Vite and Webpack both support code splitting through dynamic import() syntax.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Dynamic import() Basics',
      code: `// Static import: included in the main bundle
import { heavyUtility } from './heavyUtils';

// Dynamic import: loaded on demand, returns a Promise
async function handleExport() {
  // The module is fetched only when this function is called
  const { generatePDF } = await import('./pdfGenerator');
  generatePDF(data);
}

// Dynamic import with Vite/Webpack creates a separate chunk
// In the build output you'll see something like:
// dist/assets/pdfGenerator-abc123.js  (loaded lazily)
// dist/assets/index-def456.js         (main bundle)`,
      explanation:
        'Static imports are bundled into the main JavaScript file. Dynamic import() returns a Promise that resolves to the module, and the bundler (Vite or Webpack) automatically creates a separate chunk for it. The chunk is downloaded from the server only when import() is executed at runtime.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'React.lazy and Suspense for Component Splitting',
      code: `import { lazy, Suspense } from 'react';

// React.lazy takes a function that calls dynamic import()
// The module must have a default export containing a React component
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const UserProfile = lazy(() => import('./pages/UserProfile'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}`,
      explanation:
        'React.lazy wraps a dynamic import and returns a component that React can render. When the lazy component is first rendered, React triggers the import, and Suspense shows the fallback UI until the chunk is downloaded and parsed. This is the standard pattern for route-based code splitting.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Route-Based Splitting with Named Chunks',
      code: `import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Vite: use /* webpackChunkName */ or the file path for chunk names
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/dashboard">Dashboard</a>
      </nav>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}`,
      explanation:
        'Route-based splitting is the most common and effective strategy because page boundaries are natural split points. Each route loads its own chunk only when the user navigates to it. A single Suspense boundary around the Routes handles the loading state for all lazy pages. Vite automatically generates named chunks based on the file path.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Feature-Based Splitting',
      code: `import { lazy, Suspense, useState } from 'react';

// Heavy feature components loaded on demand
const RichTextEditor = lazy(() => import('./components/RichTextEditor'));
const DataVisualization = lazy(() => import('./components/DataVisualization'));

function ArticlePage({ article }) {
  const [isEditing, setIsEditing] = useState(false);
  const [showChart, setShowChart] = useState(false);

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.body}</p>

      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={() => setShowChart(true)}>Show Analytics</button>

      {isEditing && (
        <Suspense fallback={<p>Loading editor...</p>}>
          <RichTextEditor content={article.body} />
        </Suspense>
      )}

      {showChart && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <DataVisualization data={article.analytics} />
        </Suspense>
      )}
    </div>
  );
}`,
      explanation:
        'Feature-based splitting loads heavy components only when the user actually interacts with them. A rich text editor or chart library might add hundreds of kilobytes to the bundle; lazy loading them means users who only read the article never download that code. Each feature gets its own Suspense boundary with a relevant loading message.',
    },
    {
      type: 'tip',
      body: 'Use your browser DevTools Network tab or "npx vite-bundle-visualizer" (for Vite) to analyze your bundle and identify the largest modules. These are the best candidates for code splitting. Focus on splitting features and routes, not individual small components.',
    },
    {
      type: 'warning',
      body: 'React.lazy currently only supports default exports. If the module uses named exports, create an intermediate module that re-exports the component as default, or use: lazy(() => import("./Component").then(mod => ({ default: mod.NamedExport }))).',
    },
  ],
  quiz: [
    {
      id: 'code-splitting-q1',
      difficulty: 'basic',
      question: 'What does dynamic import() return?',
      options: [
        'The module object synchronously',
        'A Promise that resolves to the module object',
        'A string containing the module code',
        'A React component',
      ],
      correctIndex: 1,
      explanation:
        'Dynamic import() returns a Promise that resolves to the module. The bundler creates a separate chunk for the imported module, and the browser fetches it asynchronously when import() is called at runtime.',
    },
    {
      id: 'code-splitting-q2',
      difficulty: 'intermediate',
      question: 'Why is route-based code splitting considered the most effective strategy?',
      options: [
        'Because routes have the smallest file sizes',
        'Because page boundaries are natural split points where users expect a brief loading transition, and each page typically has unique dependencies',
        'Because React Router requires code splitting',
        'Because routes cannot be statically imported',
      ],
      correctIndex: 1,
      explanation:
        'Pages are natural split points because users expect a brief loading moment when navigating. Each page has its own set of components and dependencies that can be isolated into a chunk. This provides the best balance between bundle size reduction and user experience.',
    },
    {
      id: 'code-splitting-q3',
      difficulty: 'intermediate',
      question: 'What is the role of Suspense when used with React.lazy?',
      options: [
        'It pre-downloads all lazy components during idle time',
        'It provides a fallback UI to display while the lazy component chunk is being downloaded and parsed',
        'It prevents the lazy component from ever loading',
        'It converts dynamic imports into static imports',
      ],
      correctIndex: 1,
      explanation:
        'Suspense catches the loading state triggered by React.lazy. While the chunk is being fetched over the network, Suspense renders its fallback prop (typically a spinner or skeleton). Once the chunk loads, Suspense replaces the fallback with the actual component.',
    },
    {
      id: 'code-splitting-q4',
      difficulty: 'advanced',
      question: 'How can you handle a named export with React.lazy, which only supports default exports?',
      options: [
        'Use React.lazyNamed() instead',
        'Named exports are automatically converted to default exports',
        'Chain .then() on the import to reshape the module: lazy(() => import("./Mod").then(mod => ({ default: mod.MyComponent })))',
        'It is impossible to use named exports with code splitting',
      ],
      correctIndex: 2,
      explanation:
        'React.lazy expects the import to resolve to a module with a default export. For named exports, you can chain .then() on the dynamic import to create a synthetic module object with a default property pointing to the named export.',
    },
  ],
};

export default topic;
