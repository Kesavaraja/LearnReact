const topic = {
  id: 'tanstack-query',
  title: 'TanStack Query (React Query)',
  section: 'data-fetching',
  sectionTitle: 'Data Fetching',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'TanStack Query (formerly React Query) is a powerful data-fetching and server-state management library. It replaces the manual useState/useEffect/loading/error pattern with declarative hooks that handle caching, background refetching, stale data management, pagination, and mutations out of the box. It treats server state as fundamentally different from client state and provides purpose-built tools for it.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Setting Up TanStack Query',
      code: `import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Create a client with default options
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
      refetchOnWindowFocus: true,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourApp />
      {/* Devtools only appear in development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}`,
      explanation:
        'Wrap your app in QueryClientProvider to give all child components access to the query cache. The QueryClient is created once and holds default options for all queries. staleTime controls how long data is considered fresh. ReactQueryDevtools provides a visual inspector for debugging cache state during development.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useQuery for Data Fetching',
      code: `import { useQuery } from '@tanstack/react-query';

function fetchUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users').then((res) => {
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  });
}

function UserList() {
  const {
    data: users,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div>
      {isFetching && <span>Refreshing...</span>}
      <button onClick={() => refetch()}>Refresh</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'useQuery takes a unique queryKey (used for caching and deduplication) and a queryFn that returns a promise. It provides isLoading (first load, no cached data), isFetching (any fetch including background refetches), isError, data, and a refetch function. Multiple components using the same queryKey share the same cached data.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Query Keys with Parameters',
      code: `import { useQuery } from '@tanstack/react-query';

function fetchUser(userId) {
  return fetch(\`https://api.example.com/users/\${userId}\`).then((res) =>
    res.json()
  );
}

function UserProfile({ userId }) {
  const { data: user, isLoading } = useQuery({
    queryKey: ['users', userId],
    queryFn: () => fetchUser(userId),
    enabled: !!userId, // Only run the query if userId exists
  });

  if (!userId) return <p>Select a user</p>;
  if (isLoading) return <p>Loading...</p>;

  return <h1>{user.name}</h1>;
}

// Dependent queries
function UserPosts({ userId }) {
  const { data: user } = useQuery({
    queryKey: ['users', userId],
    queryFn: () => fetchUser(userId),
  });

  const { data: posts, isLoading } = useQuery({
    queryKey: ['posts', { userId }],
    queryFn: () =>
      fetch(\`https://api.example.com/users/\${userId}/posts\`).then((r) =>
        r.json()
      ),
    // Only fetch posts after the user has loaded
    enabled: !!user,
  });

  if (isLoading) return <p>Loading posts...</p>;

  return (
    <ul>
      {posts?.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`,
      explanation:
        'Query keys should include all variables the query depends on, like a userId. TanStack Query will automatically refetch when the key changes. The enabled option prevents a query from running until a condition is true, which is useful for dependent queries where one query relies on data from another.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useMutation for Creating, Updating, and Deleting',
      code: `import { useMutation, useQueryClient } from '@tanstack/react-query';

function CreatePost() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newPost) =>
      fetch('https://api.example.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      }).then((res) => res.json()),

    onSuccess: (data) => {
      // Invalidate the posts cache so it refetches
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      console.log('Post created:', data);
    },

    onError: (error) => {
      console.error('Failed to create post:', error.message);
    },

    onSettled: () => {
      // Runs after success or error, like finally
      console.log('Mutation finished');
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    mutation.mutate({
      title: formData.get('title'),
      body: formData.get('body'),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" required />
      <textarea name="body" placeholder="Body" required />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Creating...' : 'Create Post'}
      </button>
      {mutation.isError && <p>Error: {mutation.error.message}</p>}
      {mutation.isSuccess && <p>Post created!</p>}
    </form>
  );
}`,
      explanation:
        'useMutation handles create, update, and delete operations. It provides isPending, isError, isSuccess states and callbacks like onSuccess, onError, and onSettled. After a successful mutation, use queryClient.invalidateQueries to mark cached data as stale, triggering a refetch so the UI stays in sync with the server.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Optimistic Updates',
      code: `import { useMutation, useQueryClient } from '@tanstack/react-query';

function useToggleTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todo) =>
      fetch(\`/api/todos/\${todo.id}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      }).then((r) => r.json()),

    // Optimistically update before the server responds
    onMutate: async (todo) => {
      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['todos'] });

      // Snapshot the current value
      const previousTodos = queryClient.getQueryData(['todos']);

      // Optimistically update the cache
      queryClient.setQueryData(['todos'], (old) =>
        old.map((t) =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        )
      );

      // Return the snapshot for rollback
      return { previousTodos };
    },

    // If the mutation fails, roll back to the snapshot
    onError: (err, todo, context) => {
      queryClient.setQueryData(['todos'], context.previousTodos);
    },

    // After success or error, refetch to ensure cache matches server
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}`,
      explanation:
        'Optimistic updates make the UI feel instant by updating the cache before the server responds. The onMutate callback saves a snapshot of the current state, applies the change optimistically, and returns the snapshot. If the mutation fails, onError rolls back to the snapshot. onSettled always refetches to ensure consistency.',
    },
    {
      type: 'tip',
      body: 'staleTime and gcTime (formerly cacheTime) are different concepts. staleTime is how long data is considered fresh (no background refetch). gcTime is how long inactive data stays in the cache before garbage collection. Data can be stale but still cached, meaning the user sees cached data instantly while a background refetch updates it.',
    },
    {
      type: 'warning',
      body: 'Query keys must be serializable and should include every variable the query depends on. If your query function uses a userId, include it in the key: ["users", userId]. Forgetting to do this causes stale data bugs where changing userId shows the previous user data from cache.',
    },
  ],
  quiz: [
    {
      id: 'tanstack-query-q1',
      difficulty: 'basic',
      question: 'What is the purpose of the queryKey in useQuery?',
      options: [
        'It sets the HTTP method for the request',
        'It uniquely identifies the query for caching, deduplication, and automatic refetching when the key changes',
        'It determines the order in which queries execute',
        'It sets the URL path for the API request',
      ],
      correctIndex: 1,
      explanation:
        'The queryKey is a unique identifier that TanStack Query uses to store and retrieve cached data, deduplicate identical requests across components, and trigger automatic refetches when the key values change.',
    },
    {
      id: 'tanstack-query-q2',
      difficulty: 'intermediate',
      question: 'What does queryClient.invalidateQueries({ queryKey: ["posts"] }) do?',
      options: [
        'It permanently deletes all cached post data',
        'It marks the cached post data as stale and triggers a background refetch if any component is using that data',
        'It cancels all in-flight post requests',
        'It prevents any future queries with the "posts" key',
      ],
      correctIndex: 1,
      explanation:
        'invalidateQueries marks the matching cached data as stale. If any component is currently mounted and using that query, TanStack Query will automatically refetch the data in the background. The old data remains visible until the new data arrives.',
    },
    {
      id: 'tanstack-query-q3',
      difficulty: 'intermediate',
      question: 'What is the difference between isLoading and isFetching in useQuery?',
      options: [
        'They are identical and always have the same value',
        'isLoading is true only on the initial load with no cached data; isFetching is true whenever any fetch is in progress, including background refetches',
        'isLoading is for GET requests; isFetching is for POST requests',
        'isLoading is synchronous; isFetching is asynchronous',
      ],
      correctIndex: 1,
      explanation:
        'isLoading (also called isPending in v5) is true only when there is no cached data and the query is fetching for the first time. isFetching is true during any fetch, including background refetches when stale data is being refreshed. This distinction lets you show different UI for initial loads versus background updates.',
    },
    {
      id: 'tanstack-query-q4',
      difficulty: 'advanced',
      question: 'In an optimistic update pattern, what is the purpose of the onMutate callback returning a context object?',
      options: [
        'It sends additional data to the server along with the mutation',
        'It provides a snapshot of the previous state that can be used to roll back the cache if the mutation fails',
        'It configures the HTTP headers for the mutation request',
        'It tells TanStack Query which query key to invalidate',
      ],
      correctIndex: 1,
      explanation:
        'The value returned from onMutate is passed as the third argument (context) to onError and onSettled. By returning a snapshot of the previous cache state, you can roll back to it in onError if the server rejects the mutation, ensuring the UI stays consistent.',
    },
  ],
};

export default topic;
