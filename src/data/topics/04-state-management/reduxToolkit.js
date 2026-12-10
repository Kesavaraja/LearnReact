const topic = {
  id: 'redux-toolkit',
  title: 'Redux Toolkit (RTK)',
  section: 'state-management',
  sectionTitle: 'State Management',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'Redux Toolkit (RTK) is the official, recommended way to write Redux logic. It simplifies the most common Redux use cases by providing utilities that abstract away boilerplate: configureStore for setting up the store, createSlice for generating actions and reducers, and createAsyncThunk for handling async operations. RTK includes Immer internally, so you can write "mutative" reducer logic that is actually safe immutable updates.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Setting Up a Redux Store with configureStore',
      code: `// store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './features/counter/counterSlice';
import todosReducer from './features/todos/todosSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
  },
  // Middleware, devtools, etc. are configured automatically
});

export default store;

// main.jsx — Provide the store to the app
import { Provider } from 'react-redux';
import store from './store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);`,
      explanation:
        'configureStore wraps createStore with good defaults: it combines reducers, adds Redux DevTools Extension support, and includes redux-thunk middleware automatically. You just pass your slice reducers as an object.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating a Slice with createSlice',
      code: `// features/counter/counterSlice.js
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    history: [],
  },
  reducers: {
    increment(state) {
      // Immer lets you "mutate" state directly — it creates
      // an immutable update behind the scenes
      state.value += 1;
      state.history.push('+1');
    },
    decrement(state) {
      state.value -= 1;
      state.history.push('-1');
    },
    incrementByAmount(state, action) {
      state.value += action.payload;
      state.history.push(\`+\${action.payload}\`);
    },
    reset(state) {
      state.value = 0;
      state.history = [];
    },
  },
});

// Auto-generated action creators
export const { increment, decrement, incrementByAmount, reset } =
  counterSlice.actions;

// Reducer to plug into the store
export default counterSlice.reducer;

// Selector functions
export const selectCount = (state) => state.counter.value;
export const selectHistory = (state) => state.counter.history;`,
      explanation:
        'createSlice generates action creators and action types automatically from the reducer functions you define. The state mutations are safe because Immer tracks changes and produces a new immutable state object. Export the actions, reducer, and selector functions.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using Redux State in Components',
      code: `import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
  selectCount,
  selectHistory,
} from './counterSlice';

function Counter() {
  const count = useSelector(selectCount);
  const history = useSelector(selectHistory);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>

      <div className="buttons">
        <button onClick={() => dispatch(decrement())}>-1</button>
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <h3>History</h3>
      <ul>
        {history.map((entry, i) => (
          <li key={i}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'useSelector reads values from the Redux store and re-renders the component when those values change. useDispatch returns the dispatch function for sending actions. The component is fully reactive — it automatically updates when the relevant slice of state changes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Async Operations with createAsyncThunk',
      code: `import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Define an async thunk
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers', // action type prefix
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users');
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json(); // This becomes action.payload
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default usersSlice.reducer;

// Component usage:
// const dispatch = useDispatch();
// const { items, status, error } = useSelector((s) => s.users);
// useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);`,
      explanation:
        'createAsyncThunk generates three action types: pending, fulfilled, and rejected. The extraReducers builder handles each case. The thunk function receives the argument you dispatch with and a thunkAPI object for error handling, accessing state, and more.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'RTK Query Overview (Data Fetching)',
      code: `import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define an API service
export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
  endpoints: (builder) => ({
    getPokemonByName: builder.query({
      query: (name) => \`pokemon/\${name}\`,
    }),
    getPokemonList: builder.query({
      query: ({ limit = 20, offset = 0 }) =>
        \`pokemon?limit=\${limit}&offset=\${offset}\`,
    }),
  }),
});

// Auto-generated hooks
export const { useGetPokemonByNameQuery, useGetPokemonListQuery } = pokemonApi;

// Add to store:
// configureStore({
//   reducer: { [pokemonApi.reducerPath]: pokemonApi.reducer },
//   middleware: (getDefault) => getDefault().concat(pokemonApi.middleware),
// });

// Component usage:
function Pokemon({ name }) {
  const { data, error, isLoading } = useGetPokemonByNameQuery(name);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>{data.name}</h2>
      <img src={data.sprites.front_default} alt={data.name} />
    </div>
  );
}`,
      explanation:
        'RTK Query is a powerful data fetching and caching tool built into Redux Toolkit. It auto-generates React hooks for each endpoint, handles caching, deduplication, polling, and cache invalidation. It eliminates the need for createAsyncThunk for API calls.',
    },
    {
      type: 'tip',
      body: 'Use createSlice for synchronous state logic and createAsyncThunk for simple async operations. For full-featured API data fetching with caching, prefer RTK Query — it handles loading states, caching, deduplication, and refetching automatically.',
    },
    {
      type: 'warning',
      body: 'Even though createSlice uses Immer and lets you write "mutative" code like state.value += 1, you must NEVER mutate state outside of createSlice reducers. Only inside the reducer functions provided to createSlice is the Immer proxy active. Direct state mutation elsewhere will cause bugs.',
    },
  ],
  quiz: [
    {
      id: 'rtk-q1',
      difficulty: 'basic',
      question: 'What is the primary advantage of Redux Toolkit over plain Redux?',
      options: [
        'It uses a different state management paradigm',
        'It reduces boilerplate by auto-generating actions, using Immer for immutable updates, and providing good defaults',
        'It replaces React Context entirely',
        'It enables server-side rendering without additional configuration',
      ],
      correctIndex: 1,
      explanation:
        'Redux Toolkit simplifies Redux by auto-generating action creators and types from createSlice, using Immer for safe "mutative" syntax, and configuring the store with sensible defaults (DevTools, thunk middleware).',
    },
    {
      id: 'rtk-q2',
      difficulty: 'intermediate',
      question: 'In a createSlice reducer, why can you write state.value += 1 without breaking immutability?',
      options: [
        'React automatically detects mutations and creates copies',
        'Redux Toolkit uses Immer internally, which intercepts mutations via a Proxy and produces immutable updates',
        'JavaScript numbers are immutable by default',
        'createSlice deep-clones the state before each reducer runs',
      ],
      correctIndex: 1,
      explanation:
        'Redux Toolkit includes Immer, which wraps your state in a Proxy. When you write what looks like a mutation, Immer records the changes and produces a new immutable state object. The original state is never actually mutated.',
    },
    {
      id: 'rtk-q3',
      difficulty: 'intermediate',
      question: 'What are the three action types generated by createAsyncThunk?',
      options: [
        'start, success, failure',
        'pending, fulfilled, rejected',
        'loading, loaded, error',
        'request, response, catch',
      ],
      correctIndex: 1,
      explanation:
        'createAsyncThunk generates three action types based on the promise lifecycle: pending (request started), fulfilled (promise resolved successfully), and rejected (promise rejected or error thrown).',
    },
    {
      id: 'rtk-q4',
      difficulty: 'advanced',
      question: 'What does RTK Query provide that createAsyncThunk does not?',
      options: [
        'The ability to dispatch actions from components',
        'Automatic caching, deduplication, polling, cache invalidation, and auto-generated React hooks',
        'TypeScript type inference for action payloads',
        'Support for WebSocket connections',
      ],
      correctIndex: 1,
      explanation:
        'RTK Query is a complete data fetching solution. Beyond simple async operations, it provides intelligent caching with configurable lifetimes, request deduplication, automatic refetching, optimistic updates, and auto-generated hooks like useGetPokemonByNameQuery.',
    },
  ],
};

export default topic;
