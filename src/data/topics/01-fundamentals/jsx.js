const topic = {
  id: 'jsx',
  title: 'JSX (JavaScript XML)',
  section: 'fundamentals',
  sectionTitle: 'React Fundamentals',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'JSX stands for JavaScript XML. It is a syntax extension for JavaScript that lets you write HTML-like markup directly inside JavaScript code. JSX is not valid JavaScript on its own — it must be compiled (typically by Babel) into regular JavaScript function calls before the browser can execute it. Every React component you write will almost certainly use JSX to describe what the UI should look like.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic JSX Element',
      code: `// JSX looks like HTML but lives inside JavaScript
function Greeting() {
  return <h1>Hello, World!</h1>;
}

// After Babel compilation, the above becomes:
// function Greeting() {
//   return React.createElement('h1', null, 'Hello, World!');
// }`,
      explanation:
        'JSX is syntactic sugar for React.createElement() calls. Babel transforms JSX into these calls at build time. The first argument is the element type, the second is props (null if none), and the third is children.',
    },
    {
      type: 'text',
      body: 'You can embed any valid JavaScript expression inside JSX by wrapping it in curly braces {}. This includes variables, function calls, ternary operators, and arithmetic. Note that statements like if/else or for loops cannot appear directly inside JSX — only expressions that produce a value.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Embedding JavaScript Expressions in JSX',
      code: `function UserCard({ user }) {
  const fullName = user.first + ' ' + user.last;
  const isAdult = user.age >= 18;

  return (
    <div className="card">
      {/* Variables */}
      <h2>{fullName}</h2>

      {/* Arithmetic expressions */}
      <p>Birth year: {new Date().getFullYear() - user.age}</p>

      {/* Ternary operator for conditional rendering */}
      <span>{isAdult ? 'Adult' : 'Minor'}</span>

      {/* Function calls */}
      <p>{fullName.toUpperCase()}</p>

      {/* Logical AND for conditional rendering */}
      {user.isPremium && <span className="badge">Premium</span>}
    </div>
  );
}`,
      explanation:
        'Curly braces {} act as an escape hatch from HTML back into JavaScript. Anything inside them is evaluated as a JavaScript expression. You can use variables, call functions, use ternary operators, and use logical operators for conditional rendering.',
    },
    {
      type: 'warning',
      body: 'JSX is NOT HTML. Key differences: use className instead of class, htmlFor instead of for, style takes an object not a string, all attributes are camelCase (onClick, tabIndex, onChange), and self-closing tags must include the slash (<img />, <br />, <input />).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'JSX vs HTML Differences',
      code: `function FormExample() {
  // Inline styles must be objects with camelCase properties
  const headingStyle = {
    fontSize: '24px',
    backgroundColor: '#f0f0f0',
    marginBottom: '16px',
  };

  return (
    <div>
      {/* className instead of class */}
      <h1 className="title" style={headingStyle}>
        Sign Up
      </h1>

      {/* htmlFor instead of for */}
      <label htmlFor="email">Email:</label>

      {/* Self-closing tags require the slash */}
      <input id="email" type="email" autoComplete="off" />
      <br />
      <img src="/logo.png" alt="Logo" />

      {/* tabIndex instead of tabindex */}
      <button tabIndex={0}>Submit</button>
    </div>
  );
}`,
      explanation:
        'JSX uses camelCase naming for attributes because they map to JavaScript DOM properties, not HTML attributes. The style attribute takes a JavaScript object rather than a CSS string. Boolean attributes like disabled can be passed without a value: <button disabled> is valid JSX.',
    },
    {
      type: 'text',
      body: 'JSX requires that you return a single root element. If you need to return multiple sibling elements without adding an extra DOM node, use a React Fragment. Fragments let you group elements without introducing unnecessary wrapper divs into the DOM.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'React Fragments',
      code: `import { Fragment } from 'react';

// Problem: JSX must have one root element
// This would cause a syntax error:
// return (
//   <h1>Title</h1>
//   <p>Content</p>
// );

// Solution 1: Explicit Fragment syntax
function ArticleA() {
  return (
    <Fragment>
      <h1>Title</h1>
      <p>Content</p>
    </Fragment>
  );
}

// Solution 2: Short syntax (more common)
function ArticleB() {
  return (
    <>
      <h1>Title</h1>
      <p>Content</p>
    </>
  );
}

// Fragment with key (required when mapping lists)
function Glossary({ items }) {
  return (
    <dl>
      {items.map((item) => (
        <Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.definition}</dd>
        </Fragment>
      ))}
    </dl>
  );
}`,
      explanation:
        'The short syntax <></> cannot accept props, so when you need to pass a key (e.g., in a list), use the explicit <Fragment key={...}> syntax. Fragments produce no extra DOM element.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Rendering Lists in JSX',
      code: `function TodoList({ todos }) {
  if (todos.length === 0) {
    return <p>No tasks yet. Add one above!</p>;
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            textDecoration: todo.done ? 'line-through' : 'none',
          }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
}`,
      explanation:
        'When rendering lists, each child element must have a unique key prop. Keys help React identify which items have changed, been added, or removed. Always use a stable unique ID — avoid using array indexes as keys when the list can be reordered.',
    },
    {
      type: 'tip',
      body: 'JSX prevents injection attacks by default. React DOM escapes any values embedded in JSX before rendering them. Everything is converted to a string before being rendered, so you can never inject anything that is not explicitly written in your application. To render raw HTML, you must explicitly use dangerouslySetInnerHTML={{ __html: htmlString }}.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'How Babel Compiles JSX (React 17+ Automatic Runtime)',
      code: `// What you write:
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <p>Welcome</p>
      </main>
    </div>
  );
}

// What Babel produces (React 17+ automatic JSX transform):
// import { jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime';
//
// function App() {
//   return _jsxs('div', {
//     className: 'app',
//     children: [
//       _jsx(Header, {}),
//       _jsx('main', {
//         children: _jsx('p', { children: 'Welcome' }),
//       }),
//     ],
//   });
// }`,
      explanation:
        'Since React 17, the new JSX transform automatically imports the jsx function from react/jsx-runtime. You no longer need to import React at the top of every file that uses JSX. Babel or your bundler handles this automatically.',
    },
  ],
  quiz: [
    {
      id: 'jsx-q1',
      difficulty: 'basic',
      question: 'What does JSX stand for and what is it?',
      options: [
        'JavaScript XML — a syntax extension that lets you write HTML-like markup in JavaScript',
        'Java Syntax Extension — a way to write Java code inside JavaScript',
        'JSON XML — a data format that combines JSON and XML',
        'JavaScript XHR — an API for making network requests',
      ],
      correctIndex: 0,
      explanation:
        'JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows you to write HTML-like code directly within your JavaScript files. It gets compiled to React.createElement() calls by Babel.',
    },
    {
      id: 'jsx-q2',
      difficulty: 'basic',
      question:
        'Which attribute name must you use in JSX to assign a CSS class to an element?',
      options: ['class', 'className', 'cssClass', 'htmlClass'],
      correctIndex: 1,
      explanation:
        'In JSX, you must use className instead of class because class is a reserved keyword in JavaScript. Similarly, you use htmlFor instead of for on label elements.',
    },
    {
      id: 'jsx-q3',
      difficulty: 'intermediate',
      question: 'What will the following JSX render?\n\n<div>{false && <p>Hello</p>}</div>',
      options: [
        'A div containing the text "false"',
        'A div containing a paragraph with "Hello"',
        'An empty div (nothing rendered inside)',
        'A runtime error because false is not valid JSX',
      ],
      correctIndex: 2,
      explanation:
        'When the left side of && is false, JavaScript short-circuits and returns false. React does not render false, null, undefined, or true — they are ignored in the output. So the div will be empty. Beware: {0 && <p>Hello</p>} would render "0" because 0 is a falsy value that React DOES render.',
    },
    {
      id: 'jsx-q4',
      difficulty: 'advanced',
      question:
        'When mapping over a list in JSX, why should you avoid using the array index as the key prop?',
      options: [
        'Array indexes are not valid JavaScript values for props',
        'Using indexes causes a compile-time error in strict mode',
        'If items are reordered, added, or removed, index-based keys cause incorrect component reuse and subtle state bugs',
        'Index keys slow down rendering because React cannot cache them',
      ],
      correctIndex: 2,
      explanation:
        'When items are reordered or removed, the index-based keys shift, causing React to associate the wrong component instance with each key. This leads to state being preserved in the wrong element, input values appearing in the wrong row, and animations breaking. Always use stable unique IDs from your data.',
    },
  ],
};

export default topic;
