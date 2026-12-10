const topic = {
  id: 'tailwind',
  title: 'Tailwind CSS',
  section: 'styling',
  sectionTitle: 'Styling',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Tailwind CSS is a utility-first CSS framework that provides low-level utility classes for building custom designs directly in your markup. Instead of writing custom CSS, you compose styles using predefined classes like flex, pt-4, text-center, and bg-blue-500. Tailwind integrates seamlessly with Vite and produces tiny production bundles by purging unused classes automatically. This approach eliminates naming fatigue, reduces context switching, and makes refactoring easier since styles live right next to the markup they affect.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Setting Up Tailwind CSS with Vite',
      code: `// 1. Install dependencies
// npm install -D tailwindcss @tailwindcss/vite

// 2. Add the plugin to vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});

// 3. Add Tailwind to your main CSS file (src/index.css)
// @import "tailwindcss";

// 4. Import the CSS file in your entry point (main.jsx)
// import './index.css';`,
      explanation:
        'Tailwind CSS v4 uses the @tailwindcss/vite plugin for seamless integration. The @import "tailwindcss" directive in your CSS file activates all of Tailwind\'s utility classes. Vite\'s build process automatically tree-shakes unused classes, so only the utilities you actually use end up in your production CSS bundle.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Building Components with Utility Classes',
      code: `function ProductCard({ product }) {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white
                    hover:shadow-xl transition-shadow duration-300">
      <img
        className="w-full h-48 object-cover"
        src={product.image}
        alt={product.name}
      />
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {product.name}
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            \${product.price}
          </span>
          <button className="bg-blue-500 hover:bg-blue-700 text-white
                             font-semibold py-2 px-4 rounded-lg
                             transition-colors duration-200
                             focus:outline-none focus:ring-2
                             focus:ring-blue-500 focus:ring-offset-2
                             active:bg-blue-800">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}`,
      explanation:
        'Tailwind classes map directly to CSS properties: p-6 sets padding to 1.5rem, text-xl sets a larger font size, rounded-xl sets border-radius, etc. Hover states use the hover: prefix, focus states use focus:, and active states use active:. transition-colors and duration-200 handle smooth transitions. The utility-first approach keeps all styling visible in the markup.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Responsive Design and Dark Mode',
      code: `function DashboardLayout({ children, sidebar }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900
                    transition-colors duration-300">
      {/* Responsive navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm
                      border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-lg font-semibold text-gray-900
                           dark:text-white">
              Dashboard
            </h1>
            {/* Show menu button on mobile, hide on desktop */}
            <button className="sm:hidden p-2 rounded-md
                               text-gray-500 hover:text-gray-700
                               dark:text-gray-400 dark:hover:text-gray-200">
              Menu
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stack on mobile, side-by-side on larger screens */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar: full width on mobile, fixed width on desktop */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg
                            shadow-sm p-4">
              {sidebar}
            </div>
          </aside>

          {/* Main content: takes remaining space */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2
                            xl:grid-cols-3 gap-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}`,
      explanation:
        'Tailwind uses mobile-first responsive design. Classes without a prefix apply to all screen sizes. Prefixed classes (sm:, md:, lg:, xl:) apply at that breakpoint and above. For example, flex-col lg:flex-row stacks items vertically by default and switches to horizontal on large screens. Dark mode uses the dark: prefix and is activated when the user\'s system prefers dark mode or when a "dark" class is on the html element.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'The cn() Utility with clsx and tailwind-merge',
      code: `// lib/utils.js
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// cn() combines clsx (conditional classes) with
// tailwind-merge (deduplicates conflicting Tailwind classes)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ---

// Button.jsx
import { cn } from '../lib/utils';

const variants = {
  primary: 'bg-blue-500 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  danger: 'bg-red-500 hover:bg-red-700 text-white',
  ghost: 'bg-transparent hover:bg-gray-100 text-gray-700',
};

const sizes = {
  sm: 'text-sm py-1.5 px-3',
  md: 'text-base py-2 px-4',
  lg: 'text-lg py-3 px-6',
};

function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        // Base styles
        'inline-flex items-center justify-center rounded-lg',
        'font-semibold transition-colors duration-200',
        'focus:outline-none focus:ring-2 focus:ring-offset-2',
        'disabled:opacity-50 disabled:pointer-events-none',
        // Variant and size
        variants[variant],
        sizes[size],
        // Allow overrides from parent
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// Usage - className prop can override internal styles
function App() {
  return (
    <div className="space-y-4">
      <Button variant="primary">Save Changes</Button>
      <Button variant="danger" size="sm">Delete</Button>
      {/* Override padding from the outside */}
      <Button variant="secondary" className="py-4 px-8">
        Custom Padding
      </Button>
    </div>
  );
}`,
      explanation:
        'The cn() utility is essential for building reusable Tailwind components. clsx handles conditional class joining (strings, objects, arrays, falsy values). tailwind-merge intelligently resolves conflicting Tailwind classes: if a component has py-2 internally but receives py-4 via className, tailwind-merge keeps only py-4. Without tailwind-merge, both classes would apply and the result would depend on CSS source order, not specificity.',
    },
    {
      type: 'tip',
      body: 'Install the Tailwind CSS IntelliSense VS Code extension for autocomplete, syntax highlighting, and linting of Tailwind classes. It dramatically speeds up development by showing available utilities and previewing colors as you type.',
    },
    {
      type: 'warning',
      body: 'Never construct Tailwind class names dynamically with string concatenation like `bg-${color}-500`. Tailwind\'s build process scans your source code for complete class strings and cannot detect partial class names. Instead, map values to complete class strings: const colors = { blue: "bg-blue-500", red: "bg-red-500" }.',
    },
  ],
  quiz: [
    {
      id: 'tailwind-q1',
      difficulty: 'basic',
      question: 'How does Tailwind CSS handle responsive design?',
      options: [
        'By using media query components like <Desktop> and <Mobile>',
        'With mobile-first breakpoint prefixes like sm:, md:, lg: that apply styles at that screen size and above',
        'By automatically detecting the device type and loading different CSS files',
        'With JavaScript that measures the window width and applies inline styles',
      ],
      correctIndex: 1,
      explanation:
        'Tailwind uses a mobile-first approach. Unprefixed classes apply to all screen sizes. Prefixed classes like sm: (640px+), md: (768px+), lg: (1024px+), and xl: (1280px+) apply at that breakpoint and above. For example, "flex-col md:flex-row" stacks items on mobile and places them in a row on medium screens and larger.',
    },
    {
      id: 'tailwind-q2',
      difficulty: 'intermediate',
      question: 'Why should you avoid dynamically constructing Tailwind class names like `bg-${color}-500`?',
      options: [
        'Dynamic strings cause runtime JavaScript errors',
        'Tailwind scans source code for complete class strings at build time and cannot detect partial class names, so dynamically constructed classes get purged',
        'Dynamic class names are slower to render',
        'Tailwind does not support color utilities',
      ],
      correctIndex: 1,
      explanation:
        'Tailwind\'s tree-shaking process scans your source files for complete, literal class name strings. It uses simple pattern matching, not runtime evaluation. A string like `bg-${color}-500` is never seen as "bg-blue-500" in the source code, so the class gets purged from the production CSS. Instead, use a mapping object with complete class strings.',
    },
    {
      id: 'tailwind-q3',
      difficulty: 'intermediate',
      question: 'What problem does tailwind-merge solve in the cn() utility?',
      options: [
        'It minifies Tailwind class names for production',
        'It adds vendor prefixes to Tailwind classes',
        'It intelligently resolves conflicting Tailwind classes, keeping only the last one for each CSS property',
        'It converts Tailwind classes to inline styles',
      ],
      correctIndex: 2,
      explanation:
        'When a component has internal classes like "py-2" but receives "py-4" as an override via className, both classes end up in the class string. Without tailwind-merge, the result depends on CSS source order (whichever appears later in the stylesheet wins), which is unpredictable. tailwind-merge detects the conflict and removes "py-2", keeping only the intended override "py-4".',
    },
    {
      id: 'tailwind-q4',
      difficulty: 'advanced',
      question: 'How does the dark: prefix work in Tailwind CSS by default?',
      options: [
        'It checks the time of day and automatically switches themes',
        'It always applies dark styles regardless of user preference',
        'It applies styles when the user\'s operating system is set to dark mode via the prefers-color-scheme media query',
        'It requires a JavaScript toggle to work and has no default behavior',
      ],
      correctIndex: 2,
      explanation:
        'By default, Tailwind\'s dark mode uses the prefers-color-scheme CSS media query, which matches the user\'s OS-level dark mode setting. You can also configure it to use a "class" strategy by setting darkMode to "class" in your Tailwind config, which activates dark styles when a "dark" class is present on the html element. The class strategy gives you manual control via JavaScript.',
    },
  ],
};

export default topic;
