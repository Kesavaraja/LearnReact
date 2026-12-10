const topic = {
  id: 'fetch-api',
  title: 'Fetch API in React',
  section: 'data-fetching',
  sectionTitle: 'Data Fetching',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'The Fetch API is a built-in browser interface for making HTTP requests. In React, you typically call fetch inside a useEffect hook to load data when a component mounts or when dependencies change. Understanding fetch in React means mastering loading states, error handling, race conditions, and cleanup with AbortController.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Fetch in useEffect',
      code: `import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error(\`HTTP error! Status: \${response.status}\`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
      explanation:
        'This is the foundational pattern for data fetching in React. We track three states: the data itself, a loading flag, and an error message. The useEffect runs once on mount (empty dependency array) and updates state as the promise resolves or rejects. Always check response.ok because fetch does not reject on HTTP error status codes like 404 or 500.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Async/Await Pattern with useEffect',
      code: `import { useState, useEffect } from 'react';

function PostDetail({ postId }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cannot make the useEffect callback itself async,
    // so define an inner async function
    async function fetchPost() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          \`https://jsonplaceholder.typicode.com/posts/\${postId}\`
        );

        if (!response.ok) {
          throw new Error(\`Post not found (status: \${response.status})\`);
        }

        const data = await response.json();
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [postId]);

  if (loading) return <p>Loading post...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!post) return null;

  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </article>
  );
}`,
      explanation:
        'The useEffect callback cannot be async directly because React expects either undefined or a cleanup function as the return value. Instead, define an async function inside the effect and call it immediately. The try/catch/finally block provides clean error handling and ensures loading is always set to false.',
    },
    {
      type: 'warning',
      body: 'Never make the useEffect callback itself async (e.g., useEffect(async () => { ... })). React expects the callback to return either nothing or a cleanup function. An async function returns a Promise, which React cannot use as a cleanup function and will produce warnings.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'AbortController for Cleanup and Race Conditions',
      code: `import { useState, useEffect } from 'react';

function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    async function search() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          \`https://api.example.com/search?q=\${encodeURIComponent(query)}\`,
          { signal }
        );

        if (!response.ok) {
          throw new Error('Search failed');
        }

        const data = await response.json();
        setResults(data.results);
      } catch (err) {
        // Don't set error state if the request was aborted
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    }

    search();

    // Cleanup: abort the request if query changes or component unmounts
    return () => controller.abort();
  }, [query]);

  return (
    <div>
      {loading && <p>Searching...</p>}
      {error && <p>Error: {error}</p>}
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'AbortController is essential for preventing race conditions. When the query changes quickly, the previous request is aborted via the cleanup function so that a stale response does not overwrite newer results. Always check for AbortError before setting error state, since aborted fetches throw an error by design.',
    },
    {
      type: 'tip',
      body: 'Use encodeURIComponent when inserting user input into URLs. This prevents broken URLs and potential injection issues from special characters in the query string.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Custom useFetch Hook',
      code: `import { useState, useEffect, useRef } from 'react';

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    // Abort previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          ...options,
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Usage
function UserProfile({ userId }) {
  const { data: user, loading, error } = useFetch(
    \`https://api.example.com/users/\${userId}\`
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <h1>{user.name}</h1>;
}`,
      explanation:
        'A custom useFetch hook encapsulates the loading, error, and abort logic so every component does not need to repeat it. The hook accepts a URL and returns an object with data, loading, and error. AbortController cleanup ensures no stale state updates occur.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'POST Request with Fetch',
      code: `import { useState } from 'react';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, body, userId: 1 }),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      const data = await response.json();
      setResult(data);
      setTitle('');
      setBody('');
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Body"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Creating...' : 'Create Post'}
      </button>
      {result && <p>Created post with ID: {result.id}</p>}
    </form>
  );
}`,
      explanation:
        'For mutations (POST, PUT, DELETE), you typically trigger fetch from an event handler rather than useEffect. Set method, headers, and body in the options object. JSON.stringify converts the JavaScript object to a JSON string for the request body.',
    },
    {
      type: 'tip',
      body: 'For production applications, consider using a library like TanStack Query, SWR, or Axios instead of raw fetch. They provide caching, deduplication, automatic retries, and built-in loading/error states that save significant boilerplate.',
    },
  ],
  quiz: [
    {
      id: 'fetch-api-q1',
      difficulty: 'basic',
      question: 'Why should you NOT make the useEffect callback an async function?',
      options: [
        'Because async functions return a Promise, and React expects the callback to return undefined or a cleanup function',
        'Because async functions are slower than .then() chains',
        'Because useEffect does not support JavaScript Promises',
        'Because async functions cannot be used inside React components',
      ],
      correctIndex: 0,
      explanation:
        'React expects useEffect callbacks to return either nothing (undefined) or a cleanup function. An async function always returns a Promise, which React cannot use as a cleanup function. The solution is to define an inner async function and call it.',
    },
    {
      id: 'fetch-api-q2',
      difficulty: 'intermediate',
      question: 'What problem does AbortController solve when fetching data in useEffect?',
      options: [
        'It makes fetch requests faster by using HTTP/2',
        'It prevents race conditions by cancelling outdated requests when dependencies change or the component unmounts',
        'It automatically retries failed requests',
        'It caches responses so subsequent fetches return instantly',
      ],
      correctIndex: 1,
      explanation:
        'AbortController allows you to cancel in-flight fetch requests. When a dependency changes or the component unmounts, the cleanup function calls controller.abort(), preventing stale responses from updating state on a component that has already moved on.',
    },
    {
      id: 'fetch-api-q3',
      difficulty: 'intermediate',
      question: 'What does fetch do when the server responds with a 404 status?',
      options: [
        'It throws an error automatically that can be caught in a catch block',
        'It resolves the promise successfully but sets response.ok to false',
        'It returns null',
        'It retries the request three times before failing',
      ],
      correctIndex: 1,
      explanation:
        'Unlike Axios, the Fetch API only rejects the promise on network failures (e.g., no internet). For HTTP error statuses like 404 or 500, the promise resolves normally but response.ok is false and response.status contains the error code. You must check response.ok manually.',
    },
    {
      id: 'fetch-api-q4',
      difficulty: 'advanced',
      question: 'In the AbortController pattern, why should you check err.name !== "AbortError" before setting error state?',
      options: [
        'Because AbortError crashes the React application if not caught',
        'Because aborted requests are intentional cancellations, not real errors that the user should see',
        'Because AbortError is not a real JavaScript error object',
        'Because React will re-render infinitely if AbortError is set in state',
      ],
      correctIndex: 1,
      explanation:
        'When you call controller.abort(), the in-flight fetch rejects with an AbortError. This is an intentional cancellation (triggered by your cleanup function), not a genuine failure. Displaying it as an error message to the user would be confusing and incorrect.',
    },
  ],
};

export default topic;
