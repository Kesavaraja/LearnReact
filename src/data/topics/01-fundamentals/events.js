const topic = {
  id: 'events',
  title: 'Event Handling',
  section: 'fundamentals',
  sectionTitle: 'React Fundamentals',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'React handles events using its own system called Synthetic Events. Instead of attaching event listeners directly to DOM nodes, React uses event delegation — it attaches a single listener at the root of your application and handles all events from there. Synthetic events wrap the browser\'s native events, providing a consistent cross-browser API with the same interface regardless of which browser your user is on.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Event Handling',
      code: `import { useState } from 'react';

function ButtonExample() {
  const [count, setCount] = useState(0);

  // Event handler as a named function
  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  // Event handler that receives the event object
  const handleMouseEnter = (event) => {
    console.log('Mouse entered at:', event.clientX, event.clientY);
  };

  return (
    <div>
      <p>Clicked {count} times</p>

      {/* Pass the function reference — do NOT call it */}
      <button onClick={handleClick}>Click me</button>

      {/* Inline handler (fine for simple logic) */}
      <button onClick={() => setCount(0)}>Reset</button>

      <div
        onMouseEnter={handleMouseEnter}
        style={{ padding: '20px', background: '#eee' }}
      >
        Hover over me
      </div>
    </div>
  );
}`,
      explanation:
        'React event names are camelCase (onClick, onMouseEnter, onChange) instead of lowercase HTML attributes (onclick, onmouseenter). You pass a function reference, not a string. The event handler receives a SyntheticEvent object with properties like target, currentTarget, preventDefault(), and stopPropagation().',
    },
    {
      type: 'warning',
      body: 'A common mistake is calling the function instead of passing a reference. Writing onClick={handleClick()} calls handleClick immediately during render and passes its return value (usually undefined) as the handler. Write onClick={handleClick} instead. If you need to pass arguments, use an arrow function: onClick={() => handleClick(id)}.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Passing Arguments to Event Handlers',
      code: `import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Build a project', done: false },
    { id: 3, text: 'Deploy to production', done: false },
  ]);

  // Handler that needs an ID argument
  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <span
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            onClick={() => handleToggle(todo.id)}
          >
            {todo.text}
          </span>
          {/* Arrow function wraps the handler so we can pass the id */}
          <button onClick={() => handleDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}`,
      explanation:
        'When you need to pass extra arguments to an event handler (like an item ID), wrap the handler call in an arrow function. The arrow function creates a new function per render, which is the idiomatic pattern. For performance-critical lists with thousands of items, consider event delegation on the parent instead.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Preventing Default Behavior',
      code: `function FormExample() {
  const handleSubmit = (event) => {
    // Prevent the browser's default form submission (page reload)
    event.preventDefault();
    console.log('Form submitted via JavaScript');
  };

  const handleLinkClick = (event) => {
    // Prevent the browser from navigating
    event.preventDefault();
    console.log('Link clicked but navigation prevented');
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter something" />
        <button type="submit">Submit</button>
      </form>

      <a href="https://example.com" onClick={handleLinkClick}>
        Click me (will not navigate)
      </a>
    </div>
  );
}

// Common pattern: preventing default on keypress
function SearchInput({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // Prevent form submission if inside a form
      onSearch(query);
    }
  };

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Search..."
    />
  );
}`,
      explanation:
        'In React, you cannot return false from an event handler to prevent default behavior (like you could in old-school HTML). You must explicitly call event.preventDefault(). This is used commonly for form submissions, link clicks, and keyboard events.',
    },
    {
      type: 'text',
      body: 'React Synthetic Events wrap native browser events to provide a consistent interface. The SyntheticEvent has the same properties and methods as the native event (target, currentTarget, preventDefault, stopPropagation), but works identically across all browsers. You can access the underlying native event via event.nativeEvent if needed.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Synthetic Events and the Event Object',
      code: `function EventInspector() {
  const handleClick = (event) => {
    // SyntheticEvent properties
    console.log('type:', event.type);               // 'click'
    console.log('target:', event.target);            // the clicked DOM element
    console.log('currentTarget:', event.currentTarget); // the element the handler is on
    console.log('timeStamp:', event.timeStamp);

    // Access the native browser event if needed
    console.log('native:', event.nativeEvent);

    // Mouse-specific properties
    console.log('clientX:', event.clientX);
    console.log('button:', event.button); // 0=left, 1=middle, 2=right
  };

  const handleInput = (event) => {
    // For input elements, event.target.value gives the current value
    console.log('Input value:', event.target.value);

    // For checkboxes, use event.target.checked
    // For select elements, use event.target.value
  };

  return (
    <div>
      <button onClick={handleClick}>Inspect Click Event</button>
      <input onChange={handleInput} placeholder="Type something" />
    </div>
  );
}`,
      explanation:
        'SyntheticEvent objects are pooled and reused for performance in React 16 and earlier, meaning properties are nullified after the handler completes. In React 17+, event pooling was removed — events are no longer pooled, so you can access properties asynchronously without calling event.persist().',
    },
    {
      type: 'tip',
      body: 'Event pooling was a React 16 optimization that reused SyntheticEvent objects. It caused confusing bugs when accessing events inside async code (setTimeout, promises). React 17 removed event pooling entirely, so event.persist() is no longer necessary. If you see it in old code, it can safely be removed.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Event Bubbling and stopPropagation',
      code: `function EventBubbling() {
  const handleOuterClick = () => {
    console.log('Outer div clicked');
  };

  const handleInnerClick = (event) => {
    console.log('Inner button clicked');
    // Without stopPropagation, the outer handler fires too
  };

  const handleStoppedClick = (event) => {
    event.stopPropagation();
    console.log('Stopped button clicked — outer will NOT fire');
  };

  return (
    <div onClick={handleOuterClick} style={{ padding: '40px', background: '#ddd' }}>
      <p>Click the gray area to trigger outer handler</p>

      {/* Clicking this fires both inner and outer handlers */}
      <button onClick={handleInnerClick}>
        Bubbles up (both fire)
      </button>

      {/* Clicking this fires only the inner handler */}
      <button onClick={handleStoppedClick}>
        Stopped (only inner fires)
      </button>
    </div>
  );
}

// Practical use case: closing a modal when clicking the overlay
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal-body"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}`,
      explanation:
        'Events in React bubble up through the component tree just like in the DOM. When you click a button inside a div, both onClick handlers fire (inner first, then outer). Use event.stopPropagation() to prevent an event from bubbling up to parent handlers. A common use case is preventing a modal overlay click from closing the modal when the user clicks inside the modal content.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Event Delegation Pattern',
      code: `import { useState } from 'react';

// Instead of attaching an onClick to each item,
// attach one handler to the parent and use event.target
function ColorPalette() {
  const [selected, setSelected] = useState(null);

  const colors = [
    { id: 'red', hex: '#e74c3c' },
    { id: 'blue', hex: '#3498db' },
    { id: 'green', hex: '#2ecc71' },
    { id: 'yellow', hex: '#f1c40f' },
    { id: 'purple', hex: '#9b59b6' },
  ];

  // One handler on the parent — uses data-attribute to identify child
  const handleClick = (event) => {
    const colorId = event.target.dataset.colorId;
    if (colorId) {
      setSelected(colorId);
    }
  };

  return (
    <div>
      <div
        onClick={handleClick}
        style={{ display: 'flex', gap: '8px' }}
      >
        {colors.map((color) => (
          <div
            key={color.id}
            data-color-id={color.id}
            style={{
              width: 50,
              height: 50,
              backgroundColor: color.hex,
              border: selected === color.id ? '3px solid black' : '3px solid transparent',
              cursor: 'pointer',
              borderRadius: '4px',
            }}
          />
        ))}
      </div>
      <p>Selected: {selected || 'None'}</p>
    </div>
  );
}`,
      explanation:
        'Event delegation attaches a single event handler to a parent element instead of one handler per child. When a child is clicked, the event bubbles up to the parent, and you identify which child was clicked using event.target or data attributes. This is more memory-efficient for large lists. Note that React itself already uses event delegation internally at the root level.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Common Event Types in React',
      code: `import { useState, useRef } from 'react';

function EventShowcase() {
  const [log, setLog] = useState([]);
  const inputRef = useRef(null);

  const addLog = (msg) => {
    setLog((prev) => [...prev.slice(-9), msg]); // keep last 10
  };

  return (
    <div>
      {/* Keyboard events */}
      <input
        ref={inputRef}
        placeholder="Type here"
        onKeyDown={(e) => addLog(\`keyDown: \${e.key}\`)}
        onKeyUp={(e) => addLog(\`keyUp: \${e.key}\`)}
        onChange={(e) => addLog(\`change: \${e.target.value}\`)}
      />

      {/* Focus events */}
      <input
        placeholder="Focus me"
        onFocus={() => addLog('focused')}
        onBlur={() => addLog('blurred')}
      />

      {/* Mouse events */}
      <div
        style={{ padding: '20px', background: '#eee', marginTop: '8px' }}
        onMouseEnter={() => addLog('mouseEnter')}
        onMouseLeave={() => addLog('mouseLeave')}
        onMouseMove={(e) => addLog(\`mouseMove: \${e.clientX},\${e.clientY}\`)}
      >
        Hover zone
      </div>

      {/* Form events */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addLog('form submitted');
        }}
        onReset={() => addLog('form reset')}
      >
        <input defaultValue="test" />
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </form>

      {/* Clipboard events */}
      <input
        placeholder="Copy/paste here"
        onCopy={() => addLog('copied')}
        onPaste={() => addLog('pasted')}
        onCut={() => addLog('cut')}
      />

      <h4>Event Log:</h4>
      <ul>
        {log.map((entry, i) => (
          <li key={i}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}`,
      explanation:
        'React supports all standard DOM events with camelCase naming: onClick, onChange, onSubmit, onKeyDown, onKeyUp, onFocus, onBlur, onMouseEnter, onMouseLeave, onScroll, onCopy, onPaste, onDrag, and many more. Each handler receives a SyntheticEvent with properties relevant to that event type.',
    },
  ],
  quiz: [
    {
      id: 'events-q1',
      difficulty: 'basic',
      question:
        'What is wrong with this JSX? <button onClick={handleClick()}>Click</button>',
      options: [
        'handleClick should be in quotes',
        'onClick should be lowercase: onclick',
        'handleClick() is called immediately during render instead of being passed as a reference — it should be onClick={handleClick}',
        'Nothing is wrong; this is valid React',
      ],
      correctIndex: 2,
      explanation:
        'The parentheses () after handleClick cause it to be invoked immediately during rendering. The return value of handleClick (likely undefined) gets assigned as the click handler. Remove the parentheses to pass the function reference: onClick={handleClick}.',
    },
    {
      id: 'events-q2',
      difficulty: 'basic',
      question:
        'How do you prevent the default form submission behavior in React?',
      options: [
        'Return false from the onSubmit handler',
        'Call event.preventDefault() in the onSubmit handler',
        'Set the form action attribute to "javascript:void(0)"',
        'Use event.stopDefault() in the handler',
      ],
      correctIndex: 1,
      explanation:
        'In React, you must explicitly call event.preventDefault() to prevent default browser behavior. Unlike vanilla HTML, returning false from a React event handler does NOT prevent default behavior. There is no stopDefault method — the correct method is preventDefault().',
    },
    {
      id: 'events-q3',
      difficulty: 'intermediate',
      question:
        'What is the difference between event.target and event.currentTarget in a React event handler?',
      options: [
        'They are always the same element',
        'event.target is the element that triggered the event; event.currentTarget is the element the handler is attached to',
        'event.target is for mouse events; event.currentTarget is for keyboard events',
        'event.currentTarget refers to the parent element; event.target refers to the child',
      ],
      correctIndex: 1,
      explanation:
        'event.target is the actual DOM element that was clicked (or triggered the event) — it could be a deeply nested child. event.currentTarget is always the element that the event handler is attached to. They differ when events bubble: clicking a <span> inside a <button onClick={handler}> gives target = span but currentTarget = button.',
    },
    {
      id: 'events-q4',
      difficulty: 'advanced',
      question:
        'In React 17+, where does React attach its event listeners, and why was this changed?',
      options: [
        'On each individual DOM element for maximum performance',
        'On the document object, same as React 16',
        'On the root DOM container (the element you pass to createRoot), enabling multiple React roots on the same page without event conflicts',
        'On the window object to capture all events globally',
      ],
      correctIndex: 2,
      explanation:
        'React 17 changed event delegation from the document to the root container element. This was important for micro-frontend architectures and gradual upgrades where multiple React versions coexist on the same page. With document-level delegation (React 16), events from one React tree could interfere with another. Root-level delegation isolates each React tree.',
    },
  ],
};

export default topic;
