const topic = {
  id: 'styled-components',
  title: 'Styled Components',
  section: 'styling',
  sectionTitle: 'Styling',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'styled-components is a CSS-in-JS library that lets you write actual CSS inside your JavaScript using tagged template literals. Each styled component generates a unique class name, eliminating class name collisions. Styles are scoped to the component, can be dynamic based on props, and are automatically vendor-prefixed. The library also supports theming, global styles, and server-side rendering.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Creating Styled Components with Tagged Template Literals',
      code: `import styled from 'styled-components';

// Tagged template literal: styled.button\`...\` creates a React component
const Button = styled.button\`
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
\`;

const Card = styled.div\`
  padding: 24px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  & h2 {
    margin: 0 0 12px;
    font-size: 20px;
  }

  & p {
    color: #666;
    line-height: 1.6;
  }
\`;

function App() {
  return (
    <Card>
      <h2>Welcome</h2>
      <p>This card uses styled-components.</p>
      <Button>Click me</Button>
    </Card>
  );
}`,
      explanation:
        'styled.button, styled.div, etc. are factory functions that accept a tagged template literal containing CSS. They return a new React component with those styles applied. The & character refers to the generated class name of the component itself, similar to Sass nesting. Each styled component gets a unique class name injected into the document head at runtime.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Props-Based Dynamic Styling',
      code: `import styled, { css } from 'styled-components';

const Button = styled.button\`
  padding: \${(props) => (props.$size === 'large' ? '14px 28px' : '10px 20px')};
  font-size: \${(props) => (props.$size === 'large' ? '18px' : '16px')};
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;

  /* Use the css helper for conditional blocks */
  \${(props) =>
    props.$variant === 'primary' &&
    css\`
      background-color: #3b82f6;
      color: white;
      &:hover {
        background-color: #2563eb;
      }
    \`}

  \${(props) =>
    props.$variant === 'secondary' &&
    css\`
      background-color: #e5e7eb;
      color: #374151;
      &:hover {
        background-color: #d1d5db;
      }
    \`}

  \${(props) =>
    props.$variant === 'danger' &&
    css\`
      background-color: #ef4444;
      color: white;
      &:hover {
        background-color: #dc2626;
      }
    \`}

  \${(props) =>
    props.$outlined &&
    css\`
      background: transparent;
      border: 2px solid currentColor;
      &:hover {
        opacity: 0.8;
      }
    \`}
\`;

function App() {
  return (
    <div>
      <Button $variant="primary">Save</Button>
      <Button $variant="secondary" $size="large">Cancel</Button>
      <Button $variant="danger" $outlined>Delete</Button>
    </div>
  );
}`,
      explanation:
        'Interpolations in the template literal receive the component props as an argument. The $ prefix on prop names (transient props) prevents them from being passed to the underlying DOM element, avoiding React warnings about unknown HTML attributes. The css helper function should be used for conditional blocks with nested selectors to ensure proper processing by styled-components.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Extending Styles and the attrs Method',
      code: `import styled from 'styled-components';

// Base component
const Input = styled.input\`
  padding: 10px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
\`;

// Extend Input with additional styles
const SearchInput = styled(Input)\`
  padding-left: 40px;
  background-image: url('data:image/svg+xml,...');
  background-repeat: no-repeat;
  background-position: 12px center;
\`;

// Use attrs to set default HTML attributes
const PasswordInput = styled(Input).attrs({
  type: 'password',
  autoComplete: 'current-password',
})\`
  letter-spacing: 2px;
\`;

// Dynamic attrs based on props
const RangeInput = styled.input.attrs((props) => ({
  type: 'range',
  min: props.$min || 0,
  max: props.$max || 100,
}))\`
  width: 100%;
  accent-color: #3b82f6;
\`;

function Form() {
  return (
    <form>
      <Input placeholder="Your name" />
      <SearchInput placeholder="Search..." />
      <PasswordInput placeholder="Password" />
      <RangeInput $min={0} $max={50} />
    </form>
  );
}`,
      explanation:
        'styled(ExistingComponent) creates a new component that inherits all styles from the parent and adds or overrides with new ones. The .attrs() method lets you set default or computed HTML attributes on a styled component, keeping the attribute logic close to the styling. Attrs can be a static object or a function receiving props for dynamic values.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Theming with ThemeProvider and createGlobalStyle',
      code: `import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';

// Define theme objects
const lightTheme = {
  colors: {
    background: '#ffffff',
    surface: '#f9fafb',
    text: '#111827',
    textSecondary: '#6b7280',
    primary: '#3b82f6',
    primaryHover: '#2563eb',
    border: '#e5e7eb',
  },
  spacing: {
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: '8px',
};

const darkTheme = {
  colors: {
    background: '#111827',
    surface: '#1f2937',
    text: '#f9fafb',
    textSecondary: '#9ca3af',
    primary: '#60a5fa',
    primaryHover: '#3b82f6',
    border: '#374151',
  },
  spacing: lightTheme.spacing,
  borderRadius: lightTheme.borderRadius,
};

// Global styles that respond to the theme
const GlobalStyle = createGlobalStyle\`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
  }

  body {
    background-color: \${({ theme }) => theme.colors.background};
    color: \${({ theme }) => theme.colors.text};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    transition: background-color 0.3s, color 0.3s;
  }
\`;

// Components access theme via props.theme
const PageWrapper = styled.div\`
  max-width: 800px;
  margin: 0 auto;
  padding: \${({ theme }) => theme.spacing.xl};
\`;

const Card = styled.div\`
  background: \${({ theme }) => theme.colors.surface};
  border: 1px solid \${({ theme }) => theme.colors.border};
  border-radius: \${({ theme }) => theme.borderRadius};
  padding: \${({ theme }) => theme.spacing.lg};
  color: \${({ theme }) => theme.colors.text};
\`;

const ToggleButton = styled.button\`
  background: \${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  padding: \${({ theme }) => theme.spacing.sm} \${({ theme }) => theme.spacing.md};
  border-radius: \${({ theme }) => theme.borderRadius};
  cursor: pointer;

  &:hover {
    background: \${({ theme }) => theme.colors.primaryHover};
  }
\`;

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <PageWrapper>
        <ToggleButton onClick={() => setIsDark(!isDark)}>
          Switch to {isDark ? 'Light' : 'Dark'} Mode
        </ToggleButton>
        <Card>
          <h2>Themed Card</h2>
          <p>This card responds to the current theme.</p>
        </Card>
      </PageWrapper>
    </ThemeProvider>
  );
}`,
      explanation:
        'ThemeProvider uses React context to pass a theme object to all styled components in its subtree. Every styled component receives the theme via props.theme in its template literal. createGlobalStyle injects global CSS (like body styles and resets) that also has access to the theme. Switching the theme object triggers a re-render of all themed components, enabling seamless dark mode toggling.',
    },
    {
      type: 'tip',
      body: 'Use the babel-plugin-styled-components (or the equivalent Vite/SWC plugin) in development. It adds meaningful display names to your styled components in React DevTools (e.g., styled(Button) instead of styled.div), makes debugging much easier, and enables server-side rendering support.',
    },
    {
      type: 'warning',
      body: 'Never define styled components inside a render function or component body. Each render would create a new component class, causing React to unmount and remount the DOM node on every update. This destroys performance and breaks animations, focus state, and transitions. Always define styled components at module scope or outside the component.',
    },
  ],
  quiz: [
    {
      id: 'styled-components-q1',
      difficulty: 'basic',
      question: 'What is the purpose of the $ prefix on props like $variant in styled-components?',
      options: [
        'It makes the prop required',
        'It marks the prop as a transient prop that is not forwarded to the underlying DOM element',
        'It enables type checking for the prop',
        'It makes the prop available in the theme',
      ],
      correctIndex: 1,
      explanation:
        'Props prefixed with $ are called transient props. They are consumed by the styled component for styling logic but are NOT passed down to the underlying HTML element. Without the $ prefix, unknown props like "variant" would end up as HTML attributes and trigger React warnings.',
    },
    {
      id: 'styled-components-q2',
      difficulty: 'intermediate',
      question: 'How do styled components in a ThemeProvider access the theme?',
      options: [
        'By importing the theme directly from the theme file',
        'Through props.theme, which is automatically injected by ThemeProvider via React context',
        'By calling useTheme() inside the template literal',
        'Through a global THEME variable',
      ],
      correctIndex: 1,
      explanation:
        'ThemeProvider uses React context to provide the theme object to all descendant styled components. Inside the tagged template literal, every interpolation function receives props with theme attached: ${({ theme }) => theme.colors.primary}. You can also access the theme in regular components using the useTheme() hook.',
    },
    {
      id: 'styled-components-q3',
      difficulty: 'intermediate',
      question: 'What does the css helper function do in styled-components?',
      options: [
        'It converts regular CSS files into styled components',
        'It processes tagged template literals with interpolations inside conditional blocks so they are handled correctly by styled-components',
        'It validates CSS syntax at build time',
        'It creates a global CSS class',
      ],
      correctIndex: 1,
      explanation:
        'The css helper ensures that interpolations and nested selectors inside conditional blocks are processed correctly by styled-components. Without it, conditional CSS blocks with interpolations may not work as expected. It returns an array of styles that styled-components can merge into the component.',
    },
    {
      id: 'styled-components-q4',
      difficulty: 'advanced',
      question: 'Why should you never define styled components inside a React component body?',
      options: [
        'It causes syntax errors in the template literals',
        'Styled-components does not support inline definitions',
        'Each render creates a new component class, causing React to unmount and remount the DOM node, destroying state, focus, and animations',
        'It prevents the theme from being passed down correctly',
      ],
      correctIndex: 2,
      explanation:
        'When a styled component is defined inside a component body, a new component type is created on every render. React sees different component types and unmounts the old instance, creating a new DOM node. This destroys internal state, CSS transitions, focus, scroll position, and causes severe performance issues. Always define styled components at module scope.',
    },
  ],
};

export default topic;
