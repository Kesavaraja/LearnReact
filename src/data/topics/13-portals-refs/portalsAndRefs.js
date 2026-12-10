const topic = {
  id: 'portals-and-refs',
  title: 'Portals & Refs',
  section: 'portals-refs',
  sectionTitle: 'Portals & Refs',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'React Portals let you render children into a DOM node that exists outside the parent component hierarchy. This is essential for UI elements that need to visually break out of their container — modals, tooltips, dropdown menus, and toast notifications. Even though the portal renders in a different DOM node, it still behaves as a normal React child: events bubble through the React tree (not the DOM tree), and context is preserved.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating a Portal',
      code: `import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  // Render into a DOM node outside #root
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root') // Target DOM node
  );
}

// In index.html, add: <div id="modal-root"></div> next to <div id="root"></div>

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h1>My App</h1>
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>Modal Title</h2>
        <p>This renders outside #root but still has access to React context.</p>
      </Modal>
    </div>
  );
}`,
      explanation:
        'createPortal takes two arguments: the JSX to render and the target DOM element. The modal renders inside #modal-root in the actual DOM, but React treats it as a child of App for event bubbling and context purposes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Tooltip with Portal',
      code: `import { createPortal } from 'react-dom';
import { useState, useRef, useEffect } from 'react';

function Tooltip({ targetRef, children }) {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (targetRef.current) {
      const rect = targetRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX + rect.width / 2,
      });
    }
  }, [targetRef]);

  return createPortal(
    <div
      className="tooltip"
      style={{
        position: 'absolute',
        top: position.top,
        left: position.left,
        transform: 'translateX(-50%)',
      }}
    >
      {children}
    </div>,
    document.body
  );
}

function App() {
  const buttonRef = useRef(null);
  const [showTip, setShowTip] = useState(false);

  return (
    <div style={{ overflow: 'hidden' }}> {/* overflow won't clip the tooltip */}
      <button
        ref={buttonRef}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
      >
        Hover me
      </button>
      {showTip && (
        <Tooltip targetRef={buttonRef}>
          This tooltip escapes overflow:hidden via a portal!
        </Tooltip>
      )}
    </div>
  );
}`,
      explanation:
        'Portals solve the classic CSS overflow problem. Without a portal, a tooltip inside a container with overflow:hidden would be clipped. Rendering via a portal into document.body lets it float above everything.',
    },
    {
      type: 'text',
      body: 'Refs provide a way to access DOM nodes or React elements directly. The useRef hook returns a mutable object with a .current property that persists across renders without causing re-renders when changed. The most common use is attaching a ref to a JSX element to get a handle on the underlying DOM node.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic useRef for DOM Access',
      code: `import { useRef, useEffect } from 'react';

function SearchInput() {
  const inputRef = useRef(null);

  // Auto-focus the input on mount
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleClear = () => {
    inputRef.current.value = '';
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={handleClear}>Clear</button>
    </div>
  );
}

// Using ref to measure element dimensions
function MeasuredBox() {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (boxRef.current) {
      const { width, height } = boxRef.current.getBoundingClientRect();
      setDimensions({ width: Math.round(width), height: Math.round(height) });
    }
  }, []);

  return (
    <div ref={boxRef} className="measured-box">
      <p>Width: {dimensions.width}px, Height: {dimensions.height}px</p>
    </div>
  );
}`,
      explanation:
        'useRef(null) creates a ref object. Passing it to a JSX element via the ref attribute attaches the DOM node to ref.current after mount. You can then call native DOM methods like focus(), getBoundingClientRect(), or scrollIntoView().',
    },
    {
      type: 'text',
      body: 'By default, React does not let you pass a ref to a function component — the ref would be undefined. React.forwardRef solves this by forwarding the ref from a parent down to a specific DOM element inside the child component. This is essential for building reusable input components, design system primitives, and any component that needs to expose its underlying DOM node.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Forwarding Refs',
      code: `import { forwardRef, useRef } from 'react';

// forwardRef wraps the component and passes ref as a second argument
const FancyInput = forwardRef(function FancyInput({ label, ...props }, ref) {
  return (
    <div className="fancy-input">
      <label>{label}</label>
      <input ref={ref} {...props} />
    </div>
  );
});

function LoginForm() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!emailRef.current.value) {
      emailRef.current.focus();
      return;
    }
    if (!passwordRef.current.value) {
      passwordRef.current.focus();
      return;
    }
    // Submit form...
  };

  return (
    <form onSubmit={handleSubmit}>
      <FancyInput ref={emailRef} label="Email" type="email" />
      <FancyInput ref={passwordRef} label="Password" type="password" />
      <button type="submit">Login</button>
    </form>
  );
}`,
      explanation:
        'forwardRef passes the ref from the parent directly through to the inner <input>. Without forwardRef, the parent would have no way to call .focus() on the input inside FancyInput.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useImperativeHandle — Controlling Exposed API',
      code: `import { forwardRef, useRef, useImperativeHandle, useState } from 'react';

const VideoPlayer = forwardRef(function VideoPlayer({ src }, ref) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Expose a limited, custom API instead of the raw DOM node
  useImperativeHandle(ref, () => ({
    play() {
      videoRef.current.play();
      setIsPlaying(true);
    },
    pause() {
      videoRef.current.pause();
      setIsPlaying(false);
    },
    restart() {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    },
    get isPlaying() {
      return isPlaying;
    },
  }), [isPlaying]);

  return <video ref={videoRef} src={src} />;
});

function App() {
  const playerRef = useRef(null);

  return (
    <div>
      <VideoPlayer ref={playerRef} src="/demo.mp4" />
      <button onClick={() => playerRef.current.play()}>Play</button>
      <button onClick={() => playerRef.current.pause()}>Pause</button>
      <button onClick={() => playerRef.current.restart()}>Restart</button>
    </div>
  );
}`,
      explanation:
        'useImperativeHandle customizes the value exposed to the parent when using ref. Instead of exposing the entire video DOM element, we expose only play, pause, and restart methods. This creates a clean, controlled API and prevents misuse of the raw DOM node.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Callback Refs for Dynamic Elements',
      code: `import { useCallback, useState } from 'react';

function DynamicList() {
  const [items, setItems] = useState([]);

  // Callback ref — called with the DOM node when attached, null when detached
  const lastItemRef = useCallback((node) => {
    if (node) {
      // Scroll to the newly added item
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const addItem = () => {
    setItems((prev) => [...prev, \`Item \${prev.length + 1}\`]);
  };

  return (
    <div>
      <button onClick={addItem}>Add Item</button>
      <ul style={{ maxHeight: '200px', overflow: 'auto' }}>
        {items.map((item, index) => (
          <li
            key={item}
            ref={index === items.length - 1 ? lastItemRef : null}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Callback ref for measuring after render
function AutoResizeTextarea() {
  const [height, setHeight] = useState('auto');

  const textareaRef = useCallback((node) => {
    if (node) {
      const observer = new ResizeObserver(() => {
        setHeight(node.scrollHeight + 'px');
      });
      observer.observe(node);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <textarea
      ref={textareaRef}
      style={{ height, overflow: 'hidden' }}
      placeholder="Type here..."
    />
  );
}`,
      explanation:
        'Callback refs receive the DOM node as an argument when mounted and null when unmounted. They are useful when you need to perform an action as soon as a ref is attached, such as scrolling to a new element or setting up observers on dynamic elements.',
    },
    {
      type: 'tip',
      body: 'Use useImperativeHandle sparingly. Most of the time, declarative props and state are the correct approach. Reserve imperative handles for cases where declarative solutions are awkward — managing focus, triggering animations, or integrating with third-party DOM libraries.',
    },
  ],
  quiz: [
    {
      id: 'pr-q1',
      difficulty: 'basic',
      question: 'What does createPortal do in React?',
      options: [
        'Creates a new React root for server-side rendering',
        'Renders children into a DOM node outside the parent component hierarchy',
        'Opens a new browser window to render components',
        'Creates a portal between two React context providers',
      ],
      correctIndex: 1,
      explanation:
        'createPortal renders a React subtree into a different DOM node while preserving its position in the React component tree for event bubbling and context.',
    },
    {
      id: 'pr-q2',
      difficulty: 'intermediate',
      question:
        'What is the primary purpose of useImperativeHandle?',
      options: [
        'To make a component render imperatively instead of declaratively',
        'To customize the instance value exposed to parent components when using ref',
        'To handle imperative DOM mutations during the commit phase',
        'To replace forwardRef with a simpler API',
      ],
      correctIndex: 1,
      explanation:
        'useImperativeHandle lets you define exactly which methods and properties the parent gets access to through ref, creating a controlled API instead of exposing the raw DOM node.',
    },
    {
      id: 'pr-q3',
      difficulty: 'intermediate',
      question:
        'If a component renders a portal into document.body, and a click happens inside the portal, which statement is TRUE about event bubbling?',
      options: [
        'The event bubbles through the DOM tree only, not the React tree',
        'The event does not bubble at all because it is in a portal',
        'The event bubbles through the React component tree, so parent React components can catch it',
        'The event bubbles only if you explicitly enable propagation',
      ],
      correctIndex: 2,
      explanation:
        'Events from portals bubble through the React tree (following the component hierarchy), not the DOM tree. A parent component can catch an event from a portal child even though they live in different DOM nodes.',
    },
    {
      id: 'pr-q4',
      difficulty: 'advanced',
      question:
        'When should you use a callback ref instead of useRef?',
      options: [
        'When you want the ref to persist across renders',
        'When you need to perform an action the moment the DOM node is attached or detached',
        'When you need to pass the ref to a class component',
        'When you want to avoid re-renders caused by ref changes',
      ],
      correctIndex: 1,
      explanation:
        'Callback refs are called immediately when the DOM node is attached (with the node) or detached (with null). This makes them ideal for measuring elements, setting up observers, or scrolling to an element right when it appears. useRef only gives you the object — it does not notify you when the current value changes.',
    },
  ],
};

export default topic;
