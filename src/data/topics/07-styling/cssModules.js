const topic = {
  id: 'css-modules',
  title: 'CSS Modules',
  section: 'styling',
  sectionTitle: 'Styling',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'CSS Modules are CSS files where all class names and animation names are scoped locally by default. When you import a CSS Module, you get an object mapping the original class names to unique, generated names. This eliminates the global scope problem of regular CSS, meaning you never have to worry about class name collisions across components. Vite has built-in support for CSS Modules with zero configuration, simply name your file with a .module.css extension.',
    },
    {
      type: 'code',
      language: 'css',
      title: 'Button.module.css - Defining Module Styles',
      code: `/* Button.module.css */
/* Each class name is automatically scoped to this file */

.button {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.1s;
}

.button:hover {
  transform: translateY(-1px);
}

.button:active {
  transform: translateY(0);
}

.primary {
  background-color: #3b82f6;
  color: white;
}

.primary:hover {
  background-color: #2563eb;
}

.secondary {
  background-color: #e5e7eb;
  color: #374151;
}

.secondary:hover {
  background-color: #d1d5db;
}

.large {
  padding: 14px 28px;
  font-size: 18px;
}

.small {
  padding: 6px 12px;
  font-size: 14px;
}

/* You can still use global selectors when needed */
:global(.visually-hidden) {
  position: absolute;
  clip: rect(0 0 0 0);
  width: 1px;
  height: 1px;
  overflow: hidden;
}`,
      explanation:
        'In a .module.css file, every class name is locally scoped. Vite transforms class names like .button into unique identifiers like .Button_button_x7ks2 at build time. Pseudo-classes like :hover and :active work normally. Use :global() to opt out of scoping for specific selectors when you need a truly global class.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using CSS Modules in a Component',
      code: `import styles from './Button.module.css';

function Button({ variant = 'primary', size = 'medium', children, ...props }) {
  // styles is an object: { button: 'Button_button_x7ks2', primary: '...', ... }
  console.log(styles);

  // Combine multiple class names
  const className = [
    styles.button,
    styles[variant],
    size !== 'medium' ? styles[size] : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

// Usage
function App() {
  return (
    <div>
      <Button variant="primary">Save</Button>
      <Button variant="secondary" size="large">Cancel</Button>
      <Button variant="primary" size="small">Delete</Button>
    </div>
  );
}`,
      explanation:
        'Import the .module.css file as a default import to get the styles object. Access class names as properties: styles.button, styles.primary, etc. To combine multiple classes, join them with a space. Dynamic class names work by using bracket notation like styles[variant]. Since the actual class names are generated hashes, you never have to worry about naming collisions with other components.',
    },
    {
      type: 'code',
      language: 'css',
      title: 'Composition with composes',
      code: `/* shared.module.css */
.flexCenter {
  display: flex;
  align-items: center;
  justify-content: center;
}

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Card.module.css */
.card {
  composes: flexCenter from './shared.module.css';
  flex-direction: column;
  padding: 24px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.title {
  composes: truncate from './shared.module.css';
  font-size: 20px;
  font-weight: 700;
  max-width: 300px;
}

/* Compose from the same file */
.highlight {
  background-color: #fef3c7;
  border: 2px solid #f59e0b;
}

.featuredCard {
  composes: card;
  composes: highlight;
  border-width: 3px;
}`,
      explanation:
        'The composes keyword lets you inherit styles from other classes, either within the same file or from another module. This is CSS Modules\' alternative to preprocessor mixins or @extend. When you import styles.featuredCard, the element automatically receives the classes for card, highlight, and featuredCard. This promotes reuse without duplicating CSS rules.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Dynamic Class Names with a Helper',
      code: `import styles from './Alert.module.css';

// Simple utility to conditionally join CSS Module classes
function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Alert({ type = 'info', dismissible = false, children, onDismiss }) {
  return (
    <div
      className={cx(
        styles.alert,
        styles[type],         // styles.info, styles.warning, styles.error
        dismissible && styles.dismissible
      )}
      role="alert"
    >
      <span className={styles.icon}>
        {type === 'info' && 'i'}
        {type === 'warning' && '!'}
        {type === 'error' && 'x'}
      </span>
      <span className={styles.message}>{children}</span>
      {dismissible && (
        <button
          className={styles.closeButton}
          onClick={onDismiss}
          aria-label="Dismiss alert"
        >
          &times;
        </button>
      )}
    </div>
  );
}

// Usage
function App() {
  return (
    <>
      <Alert type="info">Your profile has been updated.</Alert>
      <Alert type="warning" dismissible onDismiss={() => {}}>
        Your session will expire in 5 minutes.
      </Alert>
      <Alert type="error">Failed to save changes.</Alert>
    </>
  );
}`,
      explanation:
        'A small cx helper function makes combining conditional CSS Module classes cleaner. It filters out falsy values (false, undefined, empty strings) and joins the rest with spaces. For more complex scenarios, you can use the clsx library which provides the same functionality. Dynamic class selection with styles[type] works because the variant name matches the CSS class name.',
    },
    {
      type: 'tip',
      body: 'CSS Modules work perfectly with CSS custom properties (variables). Define your design tokens as CSS custom properties in a global stylesheet, then reference them in your modules. This gives you the best of both worlds: global theming with locally scoped component styles.',
    },
    {
      type: 'warning',
      body: 'CSS Modules only scope class names and animation names. Tag selectors (div, p, h1), attribute selectors, and ID selectors are NOT scoped and remain global. Always use class names in your CSS Modules to ensure proper scoping.',
    },
  ],
  quiz: [
    {
      id: 'css-modules-q1',
      difficulty: 'basic',
      question: 'What file extension tells Vite to treat a CSS file as a CSS Module?',
      options: [
        '.css',
        '.module.css',
        '.scoped.css',
        '.local.css',
      ],
      correctIndex: 1,
      explanation:
        'Vite automatically treats any file ending in .module.css as a CSS Module. The import returns a JavaScript object mapping original class names to their generated unique names. Regular .css files are treated as global stylesheets.',
    },
    {
      id: 'css-modules-q2',
      difficulty: 'basic',
      question: 'What does importing a CSS Module return?',
      options: [
        'A string containing all the CSS rules',
        'A React component that applies the styles',
        'An object mapping original class names to unique generated class names',
        'A function that accepts props and returns class names',
      ],
      correctIndex: 2,
      explanation:
        'When you import a .module.css file, you get a plain JavaScript object. The keys are the original class names you wrote (e.g., "button", "primary") and the values are unique generated names (e.g., "Button_button_x7ks2"). You use these values as className strings in your JSX.',
    },
    {
      id: 'css-modules-q3',
      difficulty: 'intermediate',
      question: 'What does the composes keyword do in CSS Modules?',
      options: [
        'It creates a new CSS variable from another class',
        'It inherits styles from another class, either in the same file or from another module',
        'It merges two CSS files into one',
        'It overrides all styles from the parent component',
      ],
      correctIndex: 1,
      explanation:
        'The composes keyword is CSS Modules\' composition mechanism. It lets a class inherit all styles from another class. When the composed class is applied to an element, the element receives both class names in the HTML, applying both sets of styles. This works across files with the "from" syntax.',
    },
    {
      id: 'css-modules-q4',
      difficulty: 'advanced',
      question: 'Which selectors are NOT locally scoped by CSS Modules?',
      options: [
        'Class selectors (.button)',
        'Animation names (@keyframes fadeIn)',
        'Tag selectors (div, p, h1) and ID selectors (#main)',
        'Pseudo-class selectors (:hover, :focus)',
      ],
      correctIndex: 2,
      explanation:
        'CSS Modules only scope class names and @keyframes animation names. Tag selectors (div, p), ID selectors (#main), and attribute selectors ([data-type]) remain global. This is why you should always use class names in CSS Modules. If you need a global class, use the :global() wrapper.',
    },
  ],
};

export default topic;
