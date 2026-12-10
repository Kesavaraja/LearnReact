const topic = {
  id: 'useref',
  title: 'useRef',
  section: 'hooks',
  sectionTitle: 'React Hooks',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'useRef returns a mutable ref object whose .current property persists across renders without causing re-renders when changed. It has two primary uses: holding a reference to a DOM element and storing mutable values that need to survive re-renders but should not trigger them.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'DOM References',
      code: `import { useRef, useEffect } from 'react';

function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input when the component mounts
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} placeholder="I focus on mount" />;
}

function ScrollToBottom() {
  const bottomRef = useRef(null);

  const scrollDown = () => {
    bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <button onClick={scrollDown}>Scroll to bottom</button>
      <div style={{ height: '2000px', background: 'linear-gradient(white, gray)' }}>
        Long content...
      </div>
      <div ref={bottomRef}>Bottom of the page</div>
    </div>
  );
}`,
      explanation: 'Pass the ref object to a JSX element via the ref attribute. After React renders the element, ref.current points to the DOM node. You can then call DOM methods like focus(), scrollIntoView(), or measure dimensions.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Mutable Values Without Re-renders',
      code: `import { useState, useRef, useEffect } from 'react';

function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const handleStop = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setElapsed(0);
  };

  return (
    <div>
      <p>Time: {elapsed}s</p>
      <button onClick={() => setIsRunning(true)} disabled={isRunning}>
        Start
      </button>
      <button onClick={handleStop} disabled={!isRunning}>
        Stop
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}`,
      explanation: 'intervalRef stores the interval ID so it can be cleared from any event handler. Unlike state, updating ref.current does not trigger a re-render. This is ideal for values that are needed by imperative code but should not affect the visual output.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Previous Value Pattern',
      code: `import { useState, useRef, useEffect } from 'react';

function usePrevious(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current; // Returns the value from the previous render
}

function Counter() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {previousCount}</p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
    </div>
  );
}`,
      explanation: 'The usePrevious hook stores the value from the previous render. During render, ref.current still holds the old value. After render, useEffect updates it to the new value. This pattern is useful for comparing current and previous props or state.',
    },
    {
      type: 'tip',
      body: 'useRef is like a box that can hold a mutable value. Updating .current does not cause a re-render. This makes it perfect for storing interval IDs, DOM nodes, previous values, or any mutable data that should not affect rendering.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Avoiding Stale Closures with Refs',
      code: `import { useState, useRef, useCallback, useEffect } from 'react';

function ChatRoom({ onMessage }) {
  const [messages, setMessages] = useState([]);

  // Store the latest callback in a ref
  const onMessageRef = useRef(onMessage);
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    const ws = new WebSocket('wss://chat.example.com');

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages(prev => [...prev, msg]);
      // Always calls the latest version of onMessage
      onMessageRef.current(msg);
    };

    return () => ws.close();
  }, []); // No need to list onMessage as a dependency

  return (
    <ul>
      {messages.map((msg, i) => (
        <li key={i}>{msg.text}</li>
      ))}
    </ul>
  );
}`,
      explanation: 'By storing the callback in a ref, the WebSocket effect does not need to close and reopen when onMessage changes. The ref always points to the latest function. This is a common pattern for event handlers in effects that should only set up once.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'forwardRef: Exposing DOM Refs to Parents',
      code: `import { useRef, forwardRef, useImperativeHandle } from 'react';

// Basic forwardRef: expose the inner DOM element
const FancyInput = forwardRef(function FancyInput(props, ref) {
  return (
    <input
      ref={ref}
      className="fancy-input"
      {...props}
    />
  );
});

// useImperativeHandle: expose a custom API instead of the DOM node
const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => {
      inputRef.current.value = '';
      inputRef.current.focus();
    },
    getValue: () => inputRef.current.value,
  }), []);

  return <input ref={inputRef} {...props} />;
});

function ParentForm() {
  const fancyRef = useRef(null);
  const customRef = useRef(null);

  return (
    <div>
      <FancyInput ref={fancyRef} placeholder="Fancy" />
      <button onClick={() => fancyRef.current.focus()}>
        Focus Fancy Input
      </button>

      <CustomInput ref={customRef} placeholder="Custom" />
      <button onClick={() => customRef.current.focus()}>Focus</button>
      <button onClick={() => customRef.current.clear()}>Clear</button>
      <button onClick={() => alert(customRef.current.getValue())}>
        Get Value
      </button>
    </div>
  );
}`,
      explanation: 'forwardRef lets a component receive a ref and pass it to a child DOM element. useImperativeHandle customizes what the ref exposes to the parent, limiting access to specific methods instead of the full DOM node. This provides a cleaner API and better encapsulation.',
    },
    {
      type: 'warning',
      body: 'Do not read or write ref.current during rendering. Refs are escape hatches for imperative code. Reading them during render makes your component behavior unpredictable. Use them in event handlers and effects only.',
    },
  ],
  quiz: [
    {
      id: 'useref-q1',
      difficulty: 'basic',
      question: 'What happens when you update ref.current?',
      options: [
        'The component re-renders with the new value',
        'Nothing visible happens — the value is stored but no re-render is triggered',
        'React throws an error because refs are read-only',
        'The ref is reset to its initial value on the next render',
      ],
      correctIndex: 1,
      explanation: 'Updating ref.current is a mutation that React does not track. It does not cause a re-render. The new value persists across renders but the UI will not update until something else triggers a re-render.',
    },
    {
      id: 'useref-q2',
      difficulty: 'intermediate',
      question: 'Why is useRef commonly used to store interval or timeout IDs?',
      options: [
        'Because setInterval returns a ref object',
        'Because the ID needs to persist across renders without causing re-renders when updated',
        'Because useState cannot store numbers',
        'Because React clears intervals stored in state',
      ],
      correctIndex: 1,
      explanation: 'Interval and timeout IDs are needed for cleanup (clearInterval) but do not affect the visual output. useRef stores them without triggering re-renders, and the value survives across renders so cleanup functions always have the correct ID.',
    },
    {
      id: 'useref-q3',
      difficulty: 'intermediate',
      question: 'What does forwardRef allow a component to do?',
      options: [
        'Forward state updates to a parent component',
        'Receive a ref from its parent and attach it to an inner DOM element or expose a custom API',
        'Create multiple refs for the same DOM element',
        'Automatically focus an element on mount',
      ],
      correctIndex: 1,
      explanation: 'forwardRef wraps a component so it can receive a ref as its second argument. The component can then attach this ref to an internal DOM element or use useImperativeHandle to expose a limited custom API to the parent.',
    },
    {
      id: 'useref-q4',
      difficulty: 'advanced',
      question: 'How does the "latest ref" pattern solve stale closure issues in effects?',
      options: [
        'It forces the effect to re-run whenever the value changes',
        'It stores the latest value in ref.current so the effect always reads the up-to-date value without re-subscribing',
        'It replaces the dependency array with a ref',
        'It makes the effect synchronous instead of asynchronous',
      ],
      correctIndex: 1,
      explanation: 'By synchronizing a ref with the latest value via useEffect, code inside a stable effect (one with [] deps) can read ref.current to get the most recent value. This avoids recreating subscriptions or event listeners when the value changes.',
    },
  ],
};

export default topic;
