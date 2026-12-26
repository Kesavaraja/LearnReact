const topic = {
  id: 'server-components-ssr',
  title: 'SSR, Hydration & Server Components',
  section: 'react-19',
  sectionTitle: 'React 19 & Modern React',
  difficulty: 'advanced',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Modern React interviews frequently test rendering strategies: <strong>CSR (Client-Side Rendering)</strong>, <strong>SSR (Server-Side Rendering)</strong>, <strong>SSG (Static Site Generation)</strong>, <strong>Hydration</strong>, and <strong>React Server Components (RSC)</strong>.',
    },
    {
      type: 'text',
      body: '<strong>How Hydration Works:</strong>\n1. The server renders your React tree to an HTML string and sends it to the browser (fast First Contentful Paint & SEO).\n2. The browser paints the non-interactive HTML immediately.\n3. JavaScript loads, and React runs <code>hydrateRoot()</code>—attaching event listeners and state to the existing DOM nodes <em>without</em> recreating them.\n4. <strong>Hydration Mismatch:</strong> If the client\'s initial render differs from the server HTML (e.g., using <code>Date.now()</code>, <code>Math.random()</code>, or <code>window.innerWidth</code> during render), React logs a hydration error.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'React Server Components (RSC) vs Client Components',
      code: `// Server Component (default in Next.js App Router — zero JS sent to browser!)
// Can directly query DB, read files, and use async/await at component level.
import db from './db';
import LikeButton from './LikeButton'; // Client Component

export default async function PostPage({ id }) {
  const post = await db.posts.findUnique({ where: { id } });

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      {/* Interactive boundary: only LikeButton JS is shipped to the client */}
      <LikeButton initialLikes={post.likes} />
    </article>
  );
}

// LikeButton.jsx
'use client'; // Marks the client boundary
import { useState } from 'react';

export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  return <button onClick={() => setLikes((l) => l + 1)}>♥ {likes}</button>;
}`,
      explanation: 'Server Components run ONLY on the server and never ship their code or dependencies (like markdown parsers or DB clients) to the browser bundle. Client Components ("use client") are pre-rendered on the server (SSR) and hydrated on the client for interactivity.',
    },
    {
      type: 'warning',
      body: 'Common Interview Misconception: "use client" does NOT mean the component skips SSR! Client Components still render to HTML on the server during SSR and then hydrate in the browser. Server Components never hydrate and cannot use useState, useEffect, or browser APIs.',
    },
    {
      type: 'tip',
      body: 'Streaming SSR with <Suspense>: React 18+ streams HTML in chunks. Slow data-fetching components wrapped in <Suspense> send a fallback first and stream their real HTML once ready, preventing slow APIs from blocking the entire page.',
    },
  ],
  quiz: [
    {
      id: 'rsc-q1',
      difficulty: 'intermediate',
      question: 'What is Hydration in React SSR?',
      options: [
        'Fetching JSON from an API after mount',
        'Attaching React event listeners and state to server-rendered HTML in the browser',
        'Compressing JavaScript bundles with gzip',
        'Converting CSS Modules into inline styles',
      ],
      correctIndex: 1,
      explanation: 'Hydration makes static server-rendered HTML interactive in the browser by attaching React\'s event handlers and initializing component state.',
    },
    {
      id: 'rsc-q2',
      difficulty: 'intermediate',
      question: 'Which of the following causes a Hydration Mismatch error?',
      options: [
        'Using useId() for form labels',
        'Rendering new Date().toLocaleTimeString() directly in JSX without a client-only guard',
        'Using CSS Modules',
        'Passing props from a Server Component to a Client Component',
      ],
      correctIndex: 1,
      explanation: 'The server and client timestamps/timezones will differ, producing different HTML strings and triggering a hydration mismatch.',
    },
    {
      id: 'rsc-q3',
      difficulty: 'advanced',
      question: 'What is the main bundle-size advantage of React Server Components (RSC)?',
      options: [
        'They minify JavaScript better than Vite',
        'Server Component code and its imports are never included in the client JavaScript bundle',
        'They disable React hydration completely',
        'They cache all images in localStorage',
      ],
      correctIndex: 1,
      explanation: 'RSCs execute exclusively on the server and stream their rendered UI description to the client, keeping heavy libraries off the client bundle.',
    },
    {
      id: 'rsc-q4',
      difficulty: 'advanced',
      question: 'Which statement about a "use client" component is true?',
      options: [
        'It never runs on the server',
        'It cannot import other Client Components',
        'It is still pre-rendered on the server during SSR and then hydrated on the client',
        'It cannot use useState or useEffect',
      ],
      correctIndex: 2,
      explanation: '"use client" marks the boundary for client interactivity; during initial page load, Client Components are still SSR-rendered to HTML and hydrated.',
    },
  ],
};

export default topic;
