const topic = {
  id: 'deployment-optimization',
  title: 'Deployment & Optimization',
  section: 'deployment',
  sectionTitle: 'Deployment',
  difficulty: 'intermediate',
  estimatedMinutes: 45,
  content: [
    {
      type: 'text',
      body: 'Deploying a React Vite application involves building optimized production assets and hosting them on a platform. Vite uses Rollup under the hood to produce highly optimized bundles with tree shaking, code splitting, and asset hashing. This topic covers the full pipeline: configuring environment variables, analyzing your bundle, optimizing performance, and deploying to popular platforms like Vercel, Netlify, and GitHub Pages, including setting up CI/CD with GitHub Actions.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'The Vite Build Process',
      code: `# Development mode — fast HMR, no optimization
npm run dev

# Production build — full optimization
npm run build

# Preview the production build locally
npm run preview

# What happens during "npm run build":
# 1. TypeScript/JSX is compiled to JavaScript
# 2. CSS modules and imports are processed
# 3. Rollup bundles everything with tree shaking
# 4. Code is split into chunks (vendor, route-based)
# 5. Assets get content hashes for cache busting (app.a1b2c3.js)
# 6. Output goes to dist/ folder

# Typical output:
# dist/
#   index.html
#   assets/
#     index-a1b2c3d4.js      (your app code)
#     index-e5f6g7h8.css     (your styles)
#     vendor-i9j0k1l2.js     (node_modules code)
#     logo-m3n4o5p6.svg      (static assets)`,
      explanation:
        'Vite dev mode uses native ESM for instant startup. The production build uses Rollup for maximum optimization. Content hashes in filenames mean browsers cache files aggressively and automatically fetch new versions when code changes. The dist/ folder is what you deploy — it is a fully static site.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Environment Variables with VITE_ Prefix',
      code: `// .env — loaded in all environments
VITE_APP_NAME=My React App
VITE_API_URL=https://api.example.com

// .env.development — only in dev mode (npm run dev)
VITE_API_URL=http://localhost:3001

// .env.production — only in production (npm run build)
VITE_API_URL=https://api.production.com
VITE_SENTRY_DSN=https://abc123@sentry.io/456

// .env.local — local overrides, gitignored
VITE_API_URL=http://localhost:8080

// Accessing in code — MUST use import.meta.env
console.log(import.meta.env.VITE_APP_NAME);     // "My React App"
console.log(import.meta.env.VITE_API_URL);       // depends on mode
console.log(import.meta.env.MODE);                // "development" or "production"
console.log(import.meta.env.DEV);                 // true in dev
console.log(import.meta.env.PROD);                // true in production

// Usage in a component
function ApiService() {
  const baseUrl = import.meta.env.VITE_API_URL;

  async function fetchData(endpoint) {
    const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
    return response.json();
  }

  return { fetchData };
}`,
      explanation:
        'Only variables prefixed with VITE_ are exposed to your client code — this prevents accidentally leaking server secrets. Vite statically replaces import.meta.env.VITE_* at build time, so the actual values are baked into the bundle. The loading order is: .env < .env.local < .env.[mode] < .env.[mode].local. Never put secrets in VITE_ variables — they end up in the browser bundle.',
    },
    {
      type: 'warning',
      body: 'VITE_ environment variables are embedded in the built JavaScript and visible to anyone who views your site source. Never put API secrets, database passwords, or private keys in VITE_ variables. Those belong on your server or in serverless functions.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Bundle Analysis with rollup-plugin-visualizer',
      code: `// Install the plugin
// npm install -D rollup-plugin-visualizer

// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,         // auto-open the report after build
      filename: 'stats.html',
      gzipSize: true,     // show gzipped sizes
      brotliSize: true,   // show brotli sizes
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Manual chunk splitting — separate large dependencies
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          charts: ['recharts'],
        },
      },
    },
  },
});`,
      explanation:
        'rollup-plugin-visualizer generates an interactive treemap showing exactly what is in your bundle and how much space each dependency takes. This is essential for identifying bloated packages. manualChunks lets you control code splitting — separating vendor code means your app code updates do not invalidate the cached vendor chunk.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Tree Shaking and Code Splitting',
      code: `// TREE SHAKING — Vite/Rollup automatically removes unused exports

// date-fns: only 'format' is included in the bundle
import { format } from 'date-fns';  // ~2KB, not 70KB+

// lodash-es: only 'debounce' is included
import { debounce } from 'lodash-es';  // use lodash-es, NOT lodash

// Avoid: this bundles ALL of lodash (~70KB)
// import _ from 'lodash';

// CODE SPLITTING — lazy load routes and heavy components
import { lazy, Suspense } from 'react';

// Each lazy import creates a separate chunk loaded on demand
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Analytics = lazy(() => import('./pages/Analytics'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Suspense>
  );
}

// CODE SPLITTING — conditional imports for features
function ReportPage() {
  async function exportToPdf() {
    // jsPDF is only loaded when the user clicks "Export"
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    doc.text('Report', 10, 10);
    doc.save('report.pdf');
  }

  return <button onClick={exportToPdf}>Export to PDF</button>;
}`,
      explanation:
        'Tree shaking removes unused code at build time. It works best with ES modules (import/export). Use lodash-es instead of lodash, and import only what you need from large libraries. Code splitting with React.lazy splits your bundle into smaller chunks loaded on demand. Route-based splitting is the most impactful — users only download code for the page they visit. Dynamic import() can also be used for features triggered by user action.',
    },
    {
      type: 'code',
      language: 'yaml',
      title: 'Deploying to Vercel',
      code: `# Option 1: Vercel CLI
# npm install -g vercel
# vercel

# Option 2: Connect your GitHub repo
# 1. Go to vercel.com and sign in with GitHub
# 2. Import your repository
# 3. Vercel auto-detects Vite and configures:
#    - Build Command: npm run build
#    - Output Directory: dist
#    - Install Command: npm install
# 4. Set environment variables in the Vercel dashboard
# 5. Every push to main auto-deploys

# vercel.json (optional, for custom config)
# {
#   "rewrites": [
#     { "source": "/(.*)", "destination": "/index.html" }
#   ]
# }

# The rewrite rule sends all routes to index.html,
# which is required for client-side routing (React Router).`,
      explanation:
        'Vercel is the simplest deployment option for Vite apps. It auto-detects the framework, runs the build, and deploys. The rewrite rule ensures that direct URL access to routes like /dashboard/settings works with React Router (without it, the server returns a 404). Vercel provides automatic HTTPS, CDN, and preview deployments for every pull request.',
    },
    {
      type: 'code',
      language: 'toml',
      title: 'Deploying to Netlify',
      code: `# netlify.toml — place in your project root
[build]
  command = "npm run build"
  publish = "dist"

# Handle client-side routing
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Deployment steps:
# 1. Push to GitHub
# 2. Go to netlify.com, import your repo
# 3. Netlify reads netlify.toml automatically
# 4. Set environment variables in the Netlify dashboard
# 5. Every push to main triggers a deploy

# Or use the CLI:
# npm install -g netlify-cli
# netlify deploy --prod --dir=dist`,
      explanation:
        'Netlify is similar to Vercel — connect your GitHub repo and it handles the rest. The netlify.toml file configures the build command, output directory, and routing redirects. The redirect rule is critical for SPAs — it tells Netlify to serve index.html for all routes instead of returning 404.',
    },
    {
      type: 'code',
      language: 'js',
      title: 'Deploying to GitHub Pages',
      code: `// vite.config.js — set the base path to your repo name
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',  // IMPORTANT for GitHub Pages
});

// For React Router, use HashRouter instead of BrowserRouter
// because GitHub Pages does not support server-side rewrites
// import { HashRouter } from 'react-router-dom';
//
// <HashRouter>
//   <App />
// </HashRouter>
//
// URLs will look like: https://user.github.io/repo/#/dashboard`,
      explanation:
        'GitHub Pages serves static files from a subdirectory, so you must set base to your repo name (with leading and trailing slashes). Without this, asset paths will be wrong. GitHub Pages does not support server-side redirects, so use HashRouter for routing (URLs use # fragments that the browser handles client-side). For custom domains, you can use BrowserRouter with a 404.html workaround.',
    },
    {
      type: 'code',
      language: 'yaml',
      title: 'CI/CD with GitHub Actions',
      code: `# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test -- --run

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        uses: actions/deploy-pages@v4`,
      explanation:
        'This GitHub Actions workflow runs on every push to main. It checks out the code, installs dependencies with npm ci (faster and deterministic), runs tests, builds the project, and deploys to GitHub Pages. The workflow uses the official GitHub Pages actions for deployment. npm ci is preferred over npm install in CI because it uses the exact versions from package-lock.json.',
    },
    {
      type: 'code',
      language: 'yaml',
      title: 'Generic CI/CD — Lint, Test, Build',
      code: `# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - run: npm ci
      - run: npm run lint
      - run: npm test -- --run --coverage
      - run: npm run build

      # Build succeeds = deploy is safe
      # Vercel/Netlify auto-deploy on push to main
      # This workflow ensures tests pass BEFORE deploy triggers`,
      explanation:
        'A CI pipeline should lint, test, and build on every push and pull request. If any step fails, the pipeline stops and the deploy does not happen. Vercel and Netlify have their own deployment hooks that trigger on push — this CI workflow acts as a safety gate. On pull requests, it validates code quality without deploying.',
    },
    {
      type: 'tip',
      body: 'Run npm run build && npx serve dist locally before deploying to catch issues early. Common problems include broken asset paths (wrong base in vite.config.js), missing environment variables, and routing 404s on refresh (missing SPA redirect rules).',
    },
  ],
  quiz: [
    {
      id: 'deploy-q1',
      difficulty: 'basic',
      question: 'Why must environment variables in a Vite project start with VITE_?',
      options: [
        'It is a JavaScript naming convention',
        'Only VITE_ prefixed variables are exposed to the client-side code, preventing accidental secret leaks',
        'Vite cannot read variables without the prefix',
        'It helps with alphabetical sorting in .env files',
      ],
      correctIndex: 1,
      explanation:
        'The VITE_ prefix is a security measure. Only variables starting with VITE_ are statically replaced in client-side code. Variables without the prefix stay server-side only, preventing sensitive data like database passwords from ending up in the browser bundle.',
    },
    {
      id: 'deploy-q2',
      difficulty: 'intermediate',
      question: 'What is the purpose of the SPA redirect/rewrite rule when deploying to Vercel or Netlify?',
      options: [
        'It redirects HTTP traffic to HTTPS',
        'It sends all routes to index.html so React Router can handle client-side routing',
        'It compresses assets for faster loading',
        'It prevents search engines from indexing the site',
      ],
      correctIndex: 1,
      explanation:
        'Single-page applications handle routing in the browser with React Router. When a user directly visits /dashboard, the server needs to return index.html (not look for a dashboard.html file). The rewrite rule ensures all routes serve index.html, and React Router takes over from there.',
    },
    {
      id: 'deploy-q3',
      difficulty: 'intermediate',
      question: 'What does rollup-plugin-visualizer help you do?',
      options: [
        'Create data visualizations and charts',
        'Visualize your component tree in the browser',
        'Generate an interactive report showing what is in your bundle and how much space each dependency takes',
        'Preview your site on different screen sizes',
      ],
      correctIndex: 2,
      explanation:
        'rollup-plugin-visualizer creates an interactive treemap of your production bundle. It shows exactly which packages and files contribute to your bundle size, making it easy to identify bloated dependencies you can replace, lazy-load, or remove.',
    },
    {
      id: 'deploy-q4',
      difficulty: 'advanced',
      question: 'Why is npm ci preferred over npm install in CI/CD pipelines?',
      options: [
        'npm ci is faster because it skips the cache',
        'npm ci installs exact versions from package-lock.json without modifying it, ensuring deterministic builds',
        'npm ci only installs production dependencies',
        'npm ci automatically runs tests after installing',
      ],
      correctIndex: 1,
      explanation:
        'npm ci (clean install) deletes node_modules and installs exact versions from package-lock.json. Unlike npm install, it never updates the lock file. This ensures every CI run uses identical dependency versions, preventing "works on my machine" issues caused by version drift.',
    },
  ],
};

export default topic;
