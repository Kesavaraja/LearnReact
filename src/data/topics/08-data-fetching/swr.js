const topic = {
  id: 'swr',
  title: 'SWR (Stale-While-Revalidate)',
  section: 'data-fetching',
  sectionTitle: 'Data Fetching',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'SWR is a React data-fetching library created by Vercel (the team behind Next.js). The name comes from the HTTP cache invalidation strategy "stale-while-revalidate": first return cached (stale) data, then send a revalidation request, and finally update with fresh data. SWR is lightweight, has a simple API, and integrates naturally with Next.js, though it works with any React setup.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic useSWR Usage',
      code: `import useSWR from 'swr';

// A fetcher function that SWR calls with the key
const fetcher = (url) => fetch(url).then((res) => {
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
});

function UserProfile({ userId }) {
  const { data, error, isLoading, isValidating, mutate } = useSWR(
    \`/api/users/\${userId}\`,
    fetcher
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
      {isValidating && <span>Updating...</span>}
      <button onClick={() => mutate()}>Refresh</button>
    </div>
  );
}`,
      explanation:
        'useSWR takes a key (typically the URL) and a fetcher function. The key serves both as the cache identifier and as the argument passed to the fetcher. SWR returns data, error, isLoading (no cached data yet), isValidating (revalidation in progress), and mutate (to trigger revalidation or update the cache manually).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Global Configuration with SWRConfig',
      code: `import { SWRConfig } from 'swr';

const globalFetcher = (url) =>
  fetch(url, {
    headers: {
      Authorization: \`Bearer \${localStorage.getItem('token')}\`,
    },
  }).then((res) => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  });

function App() {
  return (
    <SWRConfig
      value={{
        fetcher: globalFetcher,
        revalidateOnFocus: true,
        revalidateOnReconnect: true,
        dedupingInterval: 2000,
        errorRetryCount: 3,
        onError: (error, key) => {
          if (error.status === 401) {
            window.location.href = '/login';
          }
        },
      }}
    >
      <YourApp />
    </SWRConfig>
  );
}

// Now components don't need to pass a fetcher
function Posts() {
  // Uses the global fetcher automatically
  const { data } = useSWR('/api/posts');
  return <ul>{data?.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}`,
      explanation:
        'SWRConfig lets you set default options for all useSWR hooks in your app. Setting a global fetcher means you do not need to pass one to every useSWR call. You can also configure revalidation behavior, retry logic, and global error handling in one place.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Conditional Fetching and Dependent Queries',
      code: `import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((r) => r.json());

function Dashboard({ userId }) {
  // Conditional fetching: pass null to disable the request
  const { data: user } = useSWR(
    userId ? \`/api/users/\${userId}\` : null,
    fetcher
  );

  // Dependent query: only fetch projects after user loads
  const { data: projects } = useSWR(
    user ? \`/api/users/\${user.id}/projects\` : null,
    fetcher
  );

  if (!user) return <p>Loading user...</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <h2>Projects</h2>
      {projects ? (
        <ul>
          {projects.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      ) : (
        <p>Loading projects...</p>
      )}
    </div>
  );
}`,
      explanation:
        'Passing null as the key disables the fetch entirely. This is how you implement conditional and dependent queries in SWR. The projects query will not run until the user data is available, because the key evaluates to null when user is undefined.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Mutation and Optimistic Updates',
      code: `import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';

const fetcher = (url) => fetch(url).then((r) => r.json());

// Mutation fetcher receives (url, { arg }) where arg is what you pass to trigger()
async function updateUser(url, { arg }) {
  const res = await fetch(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(arg),
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

function EditProfile({ userId }) {
  const { data: user, mutate } = useSWR(\`/api/users/\${userId}\`, fetcher);
  const { trigger, isMutating } = useSWRMutation(
    \`/api/users/\${userId}\`,
    updateUser
  );

  async function handleSave(formData) {
    try {
      // Optimistic update: update the local cache immediately
      await mutate(
        async () => {
          // This runs after the optimistic data is shown
          const updated = await trigger(formData);
          return updated;
        },
        {
          optimisticData: { ...user, ...formData },
          rollbackOnError: true,
          revalidate: false,
        }
      );
    } catch (err) {
      console.error('Update failed:', err);
    }
  }

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Editing: {user.name}</h1>
      <button
        onClick={() => handleSave({ name: 'New Name' })}
        disabled={isMutating}
      >
        {isMutating ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}`,
      explanation:
        'useSWRMutation is a dedicated hook for remote mutations. The trigger function starts the mutation and passes its argument as { arg } to the mutation fetcher. For optimistic updates, call mutate with optimisticData to immediately update the cache and rollbackOnError to revert if the server rejects the change.',
    },
    {
      type: 'text',
      body: 'SWR vs TanStack Query: SWR is smaller and simpler, ideal for straightforward data-fetching needs. TanStack Query offers more features like built-in devtools, more granular cache control, query cancellation, infinite queries, and a richer mutation API. SWR integrates seamlessly with Next.js. For complex caching requirements or large applications, TanStack Query is often preferred. For smaller projects or Next.js apps, SWR is a great choice.',
    },
    {
      type: 'tip',
      body: 'SWR automatically deduplicates requests. If multiple components call useSWR with the same key simultaneously, SWR only sends one request and shares the result. This means you can freely call useSWR in any component without worrying about redundant network calls.',
    },
    {
      type: 'warning',
      body: 'The SWR key is not just a cache identifier; it is also the first argument passed to the fetcher function. If you use a non-URL key like an array, make sure your fetcher handles it correctly. For example, useSWR(["user", userId], ([_, id]) => fetchUser(id)).',
    },
  ],
  quiz: [
    {
      id: 'swr-q1',
      difficulty: 'basic',
      question: 'What does the "stale-while-revalidate" strategy mean in SWR?',
      options: [
        'Data is always fetched fresh and never cached',
        'Cached data is returned immediately (even if stale), then a background revalidation request updates the data',
        'Data is only fetched once and never updated',
        'Stale data is automatically deleted and the user sees a loading spinner during revalidation',
      ],
      correctIndex: 1,
      explanation:
        'The stale-while-revalidate strategy shows cached data to the user instantly for a fast experience, then sends a revalidation request in the background. When the fresh data arrives, the UI is updated seamlessly without a loading state.',
    },
    {
      id: 'swr-q2',
      difficulty: 'basic',
      question: 'How do you disable a fetch in SWR (conditional fetching)?',
      options: [
        'Pass enabled: false in the options',
        'Call useSWR.disable()',
        'Pass null as the key',
        'Set the fetcher to undefined',
      ],
      correctIndex: 2,
      explanation:
        'In SWR, passing null (or a function that returns null) as the key disables the fetch entirely. The hook will not call the fetcher and will return undefined for data. This is the standard pattern for conditional and dependent queries.',
    },
    {
      id: 'swr-q3',
      difficulty: 'intermediate',
      question: 'What is the difference between isLoading and isValidating in useSWR?',
      options: [
        'They are the same; isValidating is just an alias for isLoading',
        'isLoading is true only when there is no cached data and the first request is in flight; isValidating is true during any revalidation including background refetches',
        'isLoading is for GET requests; isValidating is for POST requests',
        'isLoading is synchronous; isValidating is asynchronous',
      ],
      correctIndex: 1,
      explanation:
        'isLoading is true only during the initial fetch when no cached data exists. isValidating is true whenever SWR is fetching data, including background revalidations when stale cached data is being refreshed. This lets you show a full loading state initially and a subtle "updating" indicator for revalidations.',
    },
    {
      id: 'swr-q4',
      difficulty: 'advanced',
      question: 'How does SWR handle multiple components calling useSWR with the same key simultaneously?',
      options: [
        'Each component triggers its own separate network request',
        'SWR deduplicates the requests and sends only one network request, sharing the result across all components',
        'Only the first component gets data; the rest receive undefined',
        'SWR queues the requests and sends them one at a time',
      ],
      correctIndex: 1,
      explanation:
        'SWR automatically deduplicates requests with the same key. Within a configurable deduplication interval (default 2 seconds), multiple useSWR calls with the same key result in only one network request. All components using that key receive the same cached data.',
    },
  ],
};

export default topic;
