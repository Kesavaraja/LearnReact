const topic = {
  id: 'compound-components',
  title: 'Compound Components Pattern',
  section: 'component-patterns',
  sectionTitle: 'Component Patterns',
  difficulty: 'advanced',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'The compound component pattern allows you to create components that work together to form a complete UI unit while sharing implicit state. Think of it like <select> and <option> in HTML — they do not work independently but together they form a cohesive control. In React, compound components share state through React Context (or React.Children), allowing the parent to manage state while child sub-components read from it and render accordingly.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Simple Compound Component: Tabs',
      code: `import { createContext, useContext, useState } from 'react';

// 1. Create a context for implicit state sharing
const TabsContext = createContext();

// 2. Parent component manages state
function Tabs({ defaultIndex = 0, children }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
}

// 3. Sub-component: Tab List
function TabList({ children }) {
  return <div className="tab-list" role="tablist">{children}</div>;
}

// 4. Sub-component: individual Tab
function Tab({ index, children }) {
  const { activeIndex, setActiveIndex } = useContext(TabsContext);

  return (
    <button
      role="tab"
      className={\`tab \${activeIndex === index ? 'active' : ''}\`}
      onClick={() => setActiveIndex(index)}
      aria-selected={activeIndex === index}
    >
      {children}
    </button>
  );
}

// 5. Sub-component: Tab Panels container
function TabPanels({ children }) {
  return <div className="tab-panels">{children}</div>;
}

// 6. Sub-component: individual Panel
function TabPanel({ index, children }) {
  const { activeIndex } = useContext(TabsContext);
  if (activeIndex !== index) return null;
  return <div role="tabpanel" className="tab-panel">{children}</div>;
}

// 7. Attach sub-components to parent
Tabs.TabList = TabList;
Tabs.Tab = Tab;
Tabs.TabPanels = TabPanels;
Tabs.TabPanel = TabPanel;

export default Tabs;`,
      explanation:
        'The parent Tabs component provides state through Context. Each sub-component (Tab, TabPanel) consumes the context to know which tab is active. Sub-components are attached as static properties on the parent for a clean API.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Using the Compound Tabs Component',
      code: `import Tabs from './Tabs';

function App() {
  return (
    <Tabs defaultIndex={0}>
      <Tabs.TabList>
        <Tabs.Tab index={0}>Profile</Tabs.Tab>
        <Tabs.Tab index={1}>Settings</Tabs.Tab>
        <Tabs.Tab index={2}>Notifications</Tabs.Tab>
      </Tabs.TabList>

      <Tabs.TabPanels>
        <Tabs.TabPanel index={0}>
          <h2>Profile Content</h2>
          <p>Edit your profile information here.</p>
        </Tabs.TabPanel>
        <Tabs.TabPanel index={1}>
          <h2>Settings Content</h2>
          <p>Manage your account settings.</p>
        </Tabs.TabPanel>
        <Tabs.TabPanel index={2}>
          <h2>Notifications</h2>
          <p>Configure notification preferences.</p>
        </Tabs.TabPanel>
      </Tabs.TabPanels>
    </Tabs>
  );
}`,
      explanation:
        'The consumer has full control over the structure and layout of the tabs. They can reorder sub-components, add extra markup between them, or conditionally render panels. The state management is entirely hidden inside the compound component.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'React.Children Approach (Legacy Pattern)',
      code: `import { Children, cloneElement, useState } from 'react';

function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion">
      {Children.map(children, (child, index) => {
        // Clone each child, injecting props implicitly
        return cloneElement(child, {
          isOpen: index === openIndex,
          onToggle: () =>
            setOpenIndex((prev) => (prev === index ? null : index)),
        });
      })}
    </div>
  );
}

function AccordionItem({ title, children, isOpen, onToggle }) {
  return (
    <div className="accordion-item">
      <button onClick={onToggle} className="accordion-header">
        {title}
        <span>{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && <div className="accordion-body">{children}</div>}
    </div>
  );
}

// Usage:
// <Accordion>
//   <AccordionItem title="Section 1">Content 1</AccordionItem>
//   <AccordionItem title="Section 2">Content 2</AccordionItem>
//   <AccordionItem title="Section 3">Content 3</AccordionItem>
// </Accordion>`,
      explanation:
        'The React.Children.map + cloneElement approach injects props into direct children. This works but has limitations: it breaks if you wrap children in a div or Fragment, it only works with direct children, and it is less flexible than the Context approach.',
    },
    {
      type: 'warning',
      body: 'The React.Children + cloneElement pattern is fragile. It only works with direct children — wrapping children in a Fragment or div breaks the prop injection. The Context-based approach is more robust and is the recommended way to build compound components in modern React.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Flexible Compound Component: Dropdown Menu',
      code: `import { createContext, useContext, useState, useRef, useEffect } from 'react';

const MenuContext = createContext();

function Menu({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return (
    <MenuContext.Provider value={{ isOpen, toggle, close }}>
      <div ref={menuRef} className="menu-container">
        {children}
      </div>
    </MenuContext.Provider>
  );
}

function MenuButton({ children }) {
  const { toggle, isOpen } = useContext(MenuContext);
  return (
    <button onClick={toggle} aria-expanded={isOpen}>
      {children}
    </button>
  );
}

function MenuList({ children }) {
  const { isOpen } = useContext(MenuContext);
  if (!isOpen) return null;
  return <ul className="menu-list" role="menu">{children}</ul>;
}

function MenuItem({ onSelect, children }) {
  const { close } = useContext(MenuContext);
  return (
    <li
      role="menuitem"
      className="menu-item"
      onClick={() => {
        onSelect?.();
        close();
      }}
    >
      {children}
    </li>
  );
}

Menu.Button = MenuButton;
Menu.List = MenuList;
Menu.Item = MenuItem;

export default Menu;

// Usage:
// <Menu>
//   <Menu.Button>Actions</Menu.Button>
//   <Menu.List>
//     <Menu.Item onSelect={() => console.log('Edit')}>Edit</Menu.Item>
//     <Menu.Item onSelect={() => console.log('Delete')}>Delete</Menu.Item>
//   </Menu.List>
// </Menu>`,
      explanation:
        'This dropdown menu shows the power of compound components. The consumer controls the structure and content while the Menu parent manages open/close state. Sub-components can be placed anywhere in the tree, and the Context ensures they stay in sync.',
    },
    {
      type: 'tip',
      body: 'Popular UI libraries like Radix UI, Headless UI, and Reach UI all use the compound component pattern extensively. Understanding this pattern is essential for building or consuming flexible, accessible component libraries.',
    },
  ],
  quiz: [
    {
      id: 'compound-q1',
      difficulty: 'basic',
      question: 'What is the compound component pattern in React?',
      options: [
        'A pattern where components inherit from a shared base class',
        'A group of components that work together and share implicit state to form a cohesive UI',
        'A component that accepts multiple render props',
        'A pattern that combines Redux with Context for state management',
      ],
      correctIndex: 1,
      explanation:
        'Compound components are a set of components that work together, sharing implicit state (usually via Context) to form a unified UI control. The HTML <select>/<option> pair is a natural analogy.',
    },
    {
      id: 'compound-q2',
      difficulty: 'intermediate',
      question:
        'What is the recommended way to share state between compound component sub-components in modern React?',
      options: [
        'Global variables accessible to all sub-components',
        'React.Children.map with cloneElement to inject props',
        'React Context so sub-components can be placed anywhere in the tree',
        'Redux store shared between the components',
      ],
      correctIndex: 2,
      explanation:
        'React Context is the preferred approach because sub-components can consume the context regardless of their position in the tree. The cloneElement approach only works with direct children and breaks with wrappers or Fragments.',
    },
    {
      id: 'compound-q3',
      difficulty: 'intermediate',
      question:
        'Why is React.Children.map + cloneElement considered fragile for compound components?',
      options: [
        'It is deprecated and removed in React 18',
        'It only works with direct children and breaks if children are wrapped in a Fragment or div',
        'It causes memory leaks when used with more than 5 children',
        'It does not support TypeScript type checking',
      ],
      correctIndex: 1,
      explanation:
        'cloneElement only clones direct children. If a consumer wraps sub-components in a div, Fragment, or conditional wrapper, the parent cannot find and inject props into them. Context-based state sharing has no such limitation.',
    },
    {
      id: 'compound-q4',
      difficulty: 'advanced',
      question:
        'In a compound component using Context, what pattern attaches sub-components to the parent for a clean API like <Menu.Item>?',
      options: [
        'Prototype chain inheritance between component functions',
        'Assigning sub-components as static properties on the parent component (Menu.Item = MenuItem)',
        'Using a special React.compound() API',
        'Registering sub-components in a shared Map before rendering',
      ],
      correctIndex: 1,
      explanation:
        'Sub-components are assigned as static properties on the parent component function (e.g., Menu.Button = MenuButton). This is a JavaScript convention, not a React API. It provides a namespaced API (Menu.Button, Menu.List) that groups related components together.',
    },
  ],
};

export default topic;
