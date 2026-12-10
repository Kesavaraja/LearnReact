const topic = {
  id: 'usereducer',
  title: 'useReducer',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'useReducer is an alternative to useState for managing complex state logic. It follows the reducer pattern from functional programming: given the current state and an action, return the next state. This is the same concept behind Redux, but built into React for local component state.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic useReducer',
      code: `import { useReducer } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error(\`Unknown action: \${action.type}\`);
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}`,
      explanation: 'useReducer takes a reducer function and an initial state, returning the current state and a dispatch function. You dispatch actions (plain objects with a type) and the reducer decides how state transitions happen. The reducer must be pure: no side effects, same input always produces same output.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Complex State with Actions and Payloads',
      code: `import { useReducer } from 'react';

const initialState = {
  items: [],
  total: 0,
  itemCount: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const updatedItems = [...state.items, action.payload];
      return {
        items: updatedItems,
        total: state.total + action.payload.price,
        itemCount: state.itemCount + 1,
      };
    }
    case 'REMOVE_ITEM': {
      const item = state.items.find(i => i.id === action.payload);
      return {
        items: state.items.filter(i => i.id !== action.payload),
        total: state.total - (item?.price ?? 0),
        itemCount: state.itemCount - 1,
      };
    }
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}

function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  const addProduct = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div>
      <h2>Cart ({cart.itemCount} items)</h2>
      <ul>
        {cart.items.map(item => (
          <li key={item.id}>
            {item.name} - \${item.price}
            <button
              onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>Total: \${cart.total.toFixed(2)}</p>
      <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>
        Clear Cart
      </button>
      <button
        onClick={() =>
          addProduct({ id: Date.now(), name: 'Widget', price: 9.99 })
        }
      >
        Add Widget
      </button>
    </div>
  );
}`,
      explanation: 'Actions carry a payload with the data needed for the transition. The reducer handles all state transitions in one centralized place, making it easy to understand every possible way the cart can change.',
    },
    {
      type: 'text',
      body: 'Choose useReducer over useState when: you have multiple related state values that update together, the next state depends on the previous state in complex ways, you want to centralize state transition logic, or you need to pass dispatch down instead of multiple setter callbacks.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useReducer vs useState Comparison',
      code: `// With useState — scattered update logic
function FormWithState() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});
    try {
      await submitForm({ name, email });
      setIsSubmitted(true);
    } catch (err) {
      setErrors(err.fieldErrors);
    } finally {
      setIsSubmitting(false);
    }
  };
}

// With useReducer — centralized transitions
function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: null },
      };
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, errors: {} };
    case 'SUBMIT_SUCCESS':
      return { ...state, isSubmitting: false, isSubmitted: true };
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, errors: action.errors };
    case 'RESET':
      return initialFormState;
    default:
      return state;
  }
}

const initialFormState = {
  values: { name: '', email: '' },
  errors: {},
  isSubmitting: false,
  isSubmitted: false,
};

function FormWithReducer() {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  const handleSubmit = async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      await submitForm(state.values);
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (err) {
      dispatch({ type: 'SUBMIT_ERROR', errors: err.fieldErrors });
    }
  };

  return (
    <form onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
      <input
        value={state.values.name}
        onChange={e =>
          dispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })
        }
      />
      {state.errors.name && <span>{state.errors.name}</span>}
      <button disabled={state.isSubmitting}>
        {state.isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}`,
      explanation: 'With useState, update logic is scattered across handlers. With useReducer, every state transition is defined in one place. You can also test the reducer in isolation since it is a pure function.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lazy Initialization with Init Function',
      code: `import { useReducer } from 'react';

function init(initialCount) {
  // Expensive initialization logic
  return {
    count: initialCount,
    history: [initialCount],
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'increment': {
      const newCount = state.count + 1;
      return { count: newCount, history: [...state.history, newCount] };
    }
    case 'reset':
      return init(action.payload); // Reuse the init function
    default:
      return state;
  }
}

function CounterWithHistory({ initialCount = 0 }) {
  // Third argument is the init function
  const [state, dispatch] = useReducer(reducer, initialCount, init);

  return (
    <div>
      <p>Count: {state.count}</p>
      <p>History: {state.history.join(' -> ')}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button
        onClick={() => dispatch({ type: 'reset', payload: initialCount })}
      >
        Reset
      </button>
    </div>
  );
}`,
      explanation: 'The third argument to useReducer is an initializer function. React calls init(initialArg) to compute the initial state. This is useful for expensive initialization and lets you reuse the init logic in a reset action.',
    },
    {
      type: 'tip',
      body: 'Pass dispatch down through context instead of individual callback props. Since dispatch identity is stable (it never changes between renders), child components receiving it will not re-render unnecessarily when combined with React.memo.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Combining useReducer with useContext',
      code: `import { createContext, useContext, useReducer } from 'react';

const TodoContext = createContext(null);
const TodoDispatchContext = createContext(null);

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case 'DELETE':
      return state.filter(todo => todo.id !== action.id);
    default:
      return state;
  }
}

function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, []);

  return (
    <TodoContext.Provider value={todos}>
      <TodoDispatchContext.Provider value={dispatch}>
        {children}
      </TodoDispatchContext.Provider>
    </TodoContext.Provider>
  );
}

function useTodos() {
  return useContext(TodoContext);
}

function useTodoDispatch() {
  return useContext(TodoDispatchContext);
}

function TodoList() {
  const todos = useTodos();
  const dispatch = useTodoDispatch();

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span
            onClick={() => dispatch({ type: 'TOGGLE', id: todo.id })}
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch({ type: 'DELETE', id: todo.id })}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`,
      explanation: 'Splitting state and dispatch into separate contexts is a recommended pattern. Components that only dispatch actions (like buttons) do not re-render when the state changes. This is a lightweight alternative to external state management libraries.',
    },
  ],
  quiz: [
    {
      id: 'usereducer-q1',
      difficulty: 'basic',
      question: 'What two values does useReducer return?',
      options: [
        'The reducer function and initial state',
        'The current state and a dispatch function',
        'The action type and payload',
        'A ref and a setter function',
      ],
      correctIndex: 1,
      explanation: 'useReducer returns [state, dispatch]. state is the current state value, and dispatch is a function you call with an action object to trigger a state transition through the reducer.',
    },
    {
      id: 'usereducer-q2',
      difficulty: 'intermediate',
      question: 'When should you prefer useReducer over useState?',
      options: [
        'For any state that is a number or string',
        'When state updates depend on complex logic or multiple related values change together',
        'Only when building a Redux-like architecture',
        'When you need to share state between sibling components',
      ],
      correctIndex: 1,
      explanation: 'useReducer is ideal when you have multiple related state values, complex transitions, or when the next state depends on the previous state in non-trivial ways. It centralizes transition logic and makes it testable.',
    },
    {
      id: 'usereducer-q3',
      difficulty: 'intermediate',
      question: 'What is the purpose of the third argument (init function) in useReducer(reducer, initialArg, init)?',
      options: [
        'It runs the reducer with a default action',
        'It lazily computes the initial state from the second argument',
        'It validates the initial state',
        'It sets up side effects for the reducer',
      ],
      correctIndex: 1,
      explanation: 'The init function receives initialArg and returns the computed initial state. This lazy initialization is useful for expensive computations and allows reusing the init logic in reset actions.',
    },
    {
      id: 'usereducer-q4',
      difficulty: 'advanced',
      question: 'Why is it beneficial to split state and dispatch into separate contexts when combining useReducer with useContext?',
      options: [
        'React requires them to be in separate contexts',
        'It prevents the reducer from being called too often',
        'Components that only dispatch actions avoid re-rendering when state changes',
        'It makes the context values immutable',
      ],
      correctIndex: 2,
      explanation: 'dispatch is referentially stable and never changes. By putting it in its own context, components that only need to trigger actions (like a form submit button) will not re-render when the state context value changes. Only components reading the state context re-render.',
    },
  ],
};

export default topic;
