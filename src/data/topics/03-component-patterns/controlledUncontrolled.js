const topic = {
  id: 'controlled-uncontrolled',
  title: 'Controlled vs Uncontrolled Components',
  section: 'component-patterns',
  sectionTitle: 'Component Patterns',
  difficulty: 'intermediate',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'In React, form elements like <input>, <textarea>, and <select> can be managed in two ways: controlled and uncontrolled. In a controlled component, React state is the single source of truth — the component\'s value is driven by state and updated via onChange handlers. In an uncontrolled component, the DOM itself holds the state, and you access values using refs. Understanding when to use each approach is important for building efficient forms.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Controlled Component',
      code: `import { useState } from 'react';

function ControlledInput() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', { name, email });
    // Values are already in state — use them directly
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>

      {/* Real-time validation — easy with controlled inputs */}
      {email && !email.includes('@') && (
        <p className="error">Please enter a valid email</p>
      )}

      <button type="submit" disabled={!name || !email}>
        Submit
      </button>
    </form>
  );
}`,
      explanation:
        'Every keystroke triggers onChange, which updates the state, which re-renders the input with the new value. React state is always in sync with what the user sees. This enables real-time validation, conditional disabling, and instant formatting.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Uncontrolled Component with useRef',
      code: `import { useRef } from 'react';

function UncontrolledInput() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Access values from the DOM when needed
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    console.log('Submitting:', { name, email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" ref={nameRef} defaultValue="" />
      </label>

      <label>
        Email:
        <input type="email" ref={emailRef} defaultValue="" />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}`,
      explanation:
        'Uncontrolled inputs use defaultValue instead of value and do not need onChange handlers. The DOM manages the input state. You read values from refs only when needed (e.g., on submit). This results in fewer re-renders since typing does not trigger state updates.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Uncontrolled Form with FormData API',
      code: `function FormDataExample() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // FormData collects all named inputs from the form
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    console.log(data);
    // { username: "john", password: "secret", remember: "on" }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" type="text" placeholder="Username" />
      <input name="password" type="password" placeholder="Password" />
      <label>
        <input name="remember" type="checkbox" />
        Remember me
      </label>
      <button type="submit">Login</button>
    </form>
  );
}`,
      explanation:
        'The FormData API reads values from all named form elements at submission time. This is a fully uncontrolled approach — no refs needed, no state, no onChange. It works well for simple forms where you only need values on submit.',
    },
    {
      type: 'text',
      body: 'When to use controlled components: when you need real-time validation, instant input formatting (phone numbers, credit cards), conditional rendering based on input values, dynamic form fields, or when you want to disable the submit button until the form is valid. When to use uncontrolled components: for simple forms where you only need values at submission time, when integrating with non-React code (jQuery plugins), file inputs (<input type="file"> is always uncontrolled), or when you want to avoid re-renders on every keystroke for performance.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Controlled Input with Formatting',
      code: `import { useState } from 'react';

function PhoneInput() {
  const [phone, setPhone] = useState('');

  const formatPhone = (value) => {
    // Strip non-digits
    const digits = value.replace(/\\D/g, '').slice(0, 10);

    // Format as (XXX) XXX-XXXX
    if (digits.length >= 7) {
      return \`(\${digits.slice(0, 3)}) \${digits.slice(3, 6)}-\${digits.slice(6)}\`;
    } else if (digits.length >= 4) {
      return \`(\${digits.slice(0, 3)}) \${digits.slice(3)}\`;
    } else if (digits.length > 0) {
      return \`(\${digits}\`;
    }
    return '';
  };

  return (
    <label>
      Phone:
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(formatPhone(e.target.value))}
        placeholder="(555) 123-4567"
      />
    </label>
  );
}`,
      explanation:
        'Input formatting is only possible with controlled components. Each keystroke is intercepted, the raw value is formatted, and the formatted value is set as state. The input always displays the formatted version. This cannot be done with uncontrolled inputs.',
    },
    {
      type: 'warning',
      body: 'Never switch an input between controlled and uncontrolled during its lifetime. Setting value={undefined} after previously setting value={someState} (or vice versa) will trigger a React warning. If you conditionally set the value prop, you are creating a bug. Decide upfront whether each input is controlled or uncontrolled.',
    },
    {
      type: 'tip',
      body: 'File inputs (<input type="file">) are always uncontrolled in React because their value is read-only for security reasons. You must use a ref or the FormData API to read the selected file. You cannot set the value of a file input programmatically.',
    },
  ],
  quiz: [
    {
      id: 'ctrl-q1',
      difficulty: 'basic',
      question: 'What is the key difference between controlled and uncontrolled components?',
      options: [
        'Controlled components use class syntax; uncontrolled use functional syntax',
        'Controlled components drive input values from React state; uncontrolled let the DOM manage state',
        'Controlled components can only be used in forms; uncontrolled can be used anywhere',
        'Controlled components use Redux; uncontrolled use Context',
      ],
      correctIndex: 1,
      explanation:
        'In controlled components, React state is the single source of truth — the value prop is set from state and updated via onChange. In uncontrolled components, the DOM element manages its own state, and you read values via refs when needed.',
    },
    {
      id: 'ctrl-q2',
      difficulty: 'intermediate',
      question: 'Which prop sets the initial value of an uncontrolled input without making it controlled?',
      options: [
        'value',
        'initialValue',
        'defaultValue',
        'startValue',
      ],
      correctIndex: 2,
      explanation:
        'defaultValue sets the initial value of an uncontrolled input. Using value makes the input controlled. defaultValue is only used for the initial render; subsequent changes to defaultValue are ignored by the DOM.',
    },
    {
      id: 'ctrl-q3',
      difficulty: 'intermediate',
      question: 'Why is <input type="file"> always uncontrolled in React?',
      options: [
        'React has not implemented support for file inputs yet',
        'File inputs do not fire onChange events',
        'The file input value is read-only for security reasons and cannot be set programmatically',
        'File inputs are deprecated in HTML5',
      ],
      correctIndex: 2,
      explanation:
        'For security reasons, browsers do not allow JavaScript to set the value of a file input. You can only read the selected file via a ref or the FormData API. This makes file inputs inherently uncontrolled.',
    },
    {
      id: 'ctrl-q4',
      difficulty: 'advanced',
      question:
        'What happens if you switch an input from controlled to uncontrolled (or vice versa) during its lifetime?',
      options: [
        'React automatically handles the transition smoothly',
        'The input becomes read-only',
        'React logs a warning because a component should not switch between controlled and uncontrolled',
        'The component unmounts and remounts',
      ],
      correctIndex: 2,
      explanation:
        'React will log a warning: "A component is changing a controlled input to be uncontrolled." This indicates a bug in your code. Decide upfront whether each input is controlled or uncontrolled and keep it consistent.',
    },
  ],
};

export default topic;
