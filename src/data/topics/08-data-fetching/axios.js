const topic = {
  id: 'axios',
  title: 'Axios for HTTP Requests',
  section: 'data-fetching',
  sectionTitle: 'Data Fetching',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Axios is a popular, promise-based HTTP client for the browser and Node.js. Compared to the native Fetch API, Axios automatically transforms JSON data, provides better error handling (rejecting on HTTP error statuses), supports request/response interceptors, and offers built-in cancellation. It is one of the most widely used libraries for making API calls in React applications.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Axios GET Request',
      code: `import { useState, useEffect } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        // Axios automatically parses JSON; data is in response.data
        setUsers(response.data);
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
        'Unlike fetch, Axios automatically parses the JSON response body and places it on response.data. It also rejects the promise for any non-2xx HTTP status, so you do not need to manually check response.ok.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating an Axios Instance',
      code: `import axios from 'axios';

// Create a reusable instance with default configuration
const api = axios.create({
  baseURL: 'https://api.example.com/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Usage in components
async function getUsers() {
  // Requests go to https://api.example.com/v1/users
  const response = await api.get('/users');
  return response.data;
}

async function createUser(userData) {
  const response = await api.post('/users', userData);
  return response.data;
}

async function updateUser(id, updates) {
  const response = await api.put(\`/users/\${id}\`, updates);
  return response.data;
}

async function deleteUser(id) {
  const response = await api.delete(\`/users/\${id}\`);
  return response.data;
}

export default api;`,
      explanation:
        'An Axios instance lets you set a base URL, default headers, and timeout once, then reuse them across all requests. This keeps your API calls DRY and makes it easy to change the base URL or add authentication headers in one place.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Request and Response Interceptors',
      code: `import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com/v1',
});

// Request interceptor: attach auth token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    console.log(\`[\${config.method.toUpperCase()}] \${config.url}\`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: handle global errors
api.interceptors.response.use(
  (response) => {
    // Any 2xx status triggers this
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with non-2xx status
      switch (error.response.status) {
        case 401:
          // Token expired: redirect to login
          localStorage.removeItem('authToken');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden: You do not have access');
          break;
        case 500:
          console.error('Server error: please try again later');
          break;
      }
    } else if (error.request) {
      // Request was made but no response received (network error)
      console.error('Network error: check your connection');
    }
    return Promise.reject(error);
  }
);

export default api;`,
      explanation:
        'Interceptors let you run logic before every request leaves (e.g., attaching an auth token) and after every response arrives (e.g., handling 401 redirects globally). This avoids duplicating error handling and auth logic in every component.',
    },
    {
      type: 'tip',
      body: 'Axios differentiates between three error scenarios: error.response exists if the server replied with an error status, error.request exists if the request was sent but no response came back (network issue), and otherwise the error occurred while setting up the request.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Cancellation with AbortController',
      code: `import { useState, useEffect } from 'react';
import api from './api';

function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    async function search() {
      try {
        setLoading(true);
        const response = await api.get('/search', {
          params: { q: query },
          signal: controller.signal,
        });
        setResults(response.data.results);
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Search failed:', err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    search();
    return () => controller.abort();
  }, [query]);

  return (
    <div>
      {loading && <p>Searching...</p>}
      <ul>
        {results.map((r) => (
          <li key={r.id}>{r.title}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'Axios supports cancellation using the standard AbortController API (passing signal in the config). Use axios.isCancel(err) to distinguish intentional cancellations from real errors, similar to checking err.name for AbortError with native fetch.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Detailed Error Handling',
      code: `import axios from 'axios';

async function fetchWithErrorHandling() {
  try {
    const response = await axios.get('https://api.example.com/data');
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with a status outside 2xx
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      console.error('Headers:', error.response.headers);
    } else if (error.request) {
      // Request was sent but no response received
      console.error('No response received:', error.request);
    } else {
      // Something went wrong in setting up the request
      console.error('Request setup error:', error.message);
    }

    // You can also inspect the config that triggered the error
    console.error('Request config:', error.config);
    throw error;
  }
}`,
      explanation:
        'Axios provides structured error information. The error.response object contains the status code, response data (often an API error message), and headers. error.request is the raw XMLHttpRequest object if no response was received. error.config holds the original request configuration for debugging.',
    },
    {
      type: 'warning',
      body: 'Avoid storing Axios instances in component state. Create them at module level or in a dedicated file and import them. Putting an Axios instance in state or recreating it on every render defeats the purpose of shared configuration and interceptors.',
    },
  ],
  quiz: [
    {
      id: 'axios-q1',
      difficulty: 'basic',
      question: 'How does Axios differ from the native Fetch API regarding HTTP error responses?',
      options: [
        'Axios ignores HTTP errors completely',
        'Axios automatically rejects the promise for non-2xx status codes, whereas fetch resolves with response.ok set to false',
        'Fetch rejects the promise on HTTP errors but Axios does not',
        'There is no difference; both handle errors the same way',
      ],
      correctIndex: 1,
      explanation:
        'Fetch only rejects on network failures, not HTTP error statuses. Axios rejects the promise for any response with a status code outside the 2xx range, making error handling more straightforward without manual checks.',
    },
    {
      id: 'axios-q2',
      difficulty: 'intermediate',
      question: 'What is the primary benefit of using Axios interceptors?',
      options: [
        'They make requests faster by compressing data',
        'They allow you to run shared logic (like attaching auth tokens or handling errors) for every request or response in one place',
        'They automatically cache all responses',
        'They convert XML responses to JSON',
      ],
      correctIndex: 1,
      explanation:
        'Interceptors run before every request or after every response, allowing you to centralize concerns like authentication, logging, and error handling instead of duplicating that logic in every API call.',
    },
    {
      id: 'axios-q3',
      difficulty: 'intermediate',
      question: 'When an Axios request results in a network error (no response received), which property of the error object will be defined?',
      options: [
        'error.response',
        'error.request',
        'error.data',
        'error.status',
      ],
      correctIndex: 1,
      explanation:
        'When the request was sent but no response came back (network failure, timeout), error.response is undefined but error.request contains the XMLHttpRequest that was made. If the server did respond, error.response contains the status, data, and headers.',
    },
    {
      id: 'axios-q4',
      difficulty: 'advanced',
      question: 'How do you check whether an Axios error was caused by a cancellation?',
      options: [
        'Check if error.code === "CANCELLED"',
        'Check if error.name === "AbortError"',
        'Use axios.isCancel(error)',
        'Check if error.response.status === 499',
      ],
      correctIndex: 2,
      explanation:
        'Axios provides the utility function axios.isCancel(error) to determine if an error resulted from a request cancellation. This is the recommended way to distinguish intentional aborts from real failures.',
    },
  ],
};

export default topic;
