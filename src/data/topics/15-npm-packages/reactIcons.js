const topic = {
  id: 'react-icons',
  title: 'React Icons',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'React Icons provides a massive collection of popular icon libraries as React components. Instead of loading entire icon fonts or managing SVG files manually, you import only the icons you need, keeping your bundle small. It includes icons from Font Awesome, Material Design, Heroicons, Bootstrap, Feather, and many more — all accessible with a single package.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install react-icons`,
      explanation:
        'One package gives you access to all supported icon libraries. Icons are tree-shaken, so only the ones you import end up in your bundle.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Usage — Importing Icons',
      code: `// Each icon library has a two-letter prefix
// Fa = Font Awesome, Md = Material Design, Hi = Heroicons,
// Bs = Bootstrap, Fi = Feather, Ai = Ant Design, etc.

import { FaReact, FaGithub, FaHeart } from 'react-icons/fa';
import { MdDashboard, MdSettings, MdNotifications } from 'react-icons/md';
import { HiOutlineSearch, HiOutlineBell } from 'react-icons/hi';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FiLogOut, FiUser } from 'react-icons/fi';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaReact /> My App
      </div>
      <div className="nav-icons">
        <MdDashboard />
        <HiOutlineBell />
        <MdSettings />
        <FiUser />
      </div>
    </nav>
  );
}`,
      explanation:
        'Import icons from their specific library sub-path (react-icons/fa for Font Awesome). Each icon is a React component that renders an SVG. The two-letter prefix tells you which library the icon comes from.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Sizing and Styling Icons',
      code: `import { FaStar, FaHeart, FaCheckCircle } from 'react-icons/fa';
import { IconContext } from 'react-icons';

// Method 1: Inline size and color props
function RatingStars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          size={24}
          color={star <= rating ? '#ffc107' : '#e0e0e0'}
          style={{ cursor: 'pointer', marginRight: 4 }}
        />
      ))}
    </div>
  );
}

// Method 2: CSS class styling
function StyledIcon() {
  return (
    <>
      <FaHeart className="icon-heart" />
      {/* CSS: .icon-heart { font-size: 2rem; color: red; } */}
    </>
  );
}

// Method 3: IconContext.Provider for global defaults
function App() {
  return (
    <IconContext.Provider value={{ size: '1.5rem', color: '#4a90d9' }}>
      <div className="sidebar">
        <FaCheckCircle /> {/* Inherits size and color from provider */}
        <FaHeart />
        <FaStar />
        {/* Override individually when needed */}
        <FaStar size={32} color="gold" />
      </div>
    </IconContext.Provider>
  );
}`,
      explanation:
        'Icons accept size (number in px or string like "2rem"), color, className, and style props. The IconContext.Provider lets you set default size and color for all nested icons, reducing repetition. Individual icon props override the provider.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Icon Button Component',
      code: `import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

function IconButton({ icon: Icon, label, onClick, variant = 'default' }) {
  return (
    <button
      className={\`icon-btn icon-btn--\${variant}\`}
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <Icon />
      {label && <span>{label}</span>}
    </button>
  );
}

function Toolbar() {
  return (
    <div className="toolbar">
      <IconButton icon={FaPlus} label="Add Item" variant="primary" />
      <IconButton icon={FaEdit} label="Edit" />
      <IconButton icon={FaTrash} label="Delete" variant="danger" onClick={handleDelete} />
    </div>
  );
}`,
      explanation:
        'Pass icons as props by treating the imported icon as a component reference. The icon prop receives the component itself (FaPlus), and the IconButton renders it as <Icon />. Always include aria-label for accessibility when icons have no visible text.',
    },
    {
      type: 'tip',
      body: 'Browse all available icons at react-icons.github.io/react-icons. Use the search bar to find icons by name and copy the import statement directly. Each icon page shows the exact import path you need.',
    },
    {
      type: 'warning',
      body: 'Never import from the top-level "react-icons" path. Always import from the specific library sub-path like "react-icons/fa". Importing from the top level would bundle ALL icon libraries, massively increasing your bundle size.',
    },
  ],
  quiz: [
    {
      id: 'ri-q1',
      difficulty: 'basic',
      question: 'How do you import a Font Awesome icon from react-icons?',
      options: [
        'import { FaHeart } from "react-icons"',
        'import { FaHeart } from "react-icons/fa"',
        'import FaHeart from "font-awesome/react"',
        'import { Heart } from "react-icons/fontawesome"',
      ],
      correctIndex: 1,
      explanation:
        'React Icons uses two-letter prefixes per library. Font Awesome icons use "Fa" and are imported from "react-icons/fa". Importing from the specific sub-path ensures proper tree-shaking.',
    },
    {
      id: 'ri-q2',
      difficulty: 'intermediate',
      question: 'What is the purpose of IconContext.Provider?',
      options: [
        'To load icon fonts from a CDN',
        'To set default size, color, and className for all descendant icons',
        'To cache icons in memory for performance',
        'To register custom icon libraries',
      ],
      correctIndex: 1,
      explanation:
        'IconContext.Provider accepts a value object with properties like size, color, className, and style. All React Icons components nested inside will inherit these defaults, which individual icon props can override.',
    },
    {
      id: 'ri-q3',
      difficulty: 'intermediate',
      question:
        'Why should you always include aria-label when using icons as the sole content of a button?',
      options: [
        'It improves the visual appearance of the icon',
        'It provides a text description for screen readers since the icon alone has no text meaning',
        'It is required by React or the build will fail',
        'It makes the icon animate on hover',
      ],
      correctIndex: 1,
      explanation:
        'Icons are visual elements with no inherent text meaning for assistive technologies. Without aria-label, screen reader users would encounter a button with no description. The aria-label provides the accessible name.',
    },
  ],
};

export default topic;
