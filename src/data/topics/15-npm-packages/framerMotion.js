const topic = {
  id: 'framer-motion',
  title: 'Framer Motion',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'Framer Motion is a production-ready animation library for React. It makes complex animations simple through a declarative API — you describe what a component should look like, and Framer Motion handles the transition. It supports spring physics, gestures (hover, tap, drag), layout animations, exit animations with AnimatePresence, and scroll-triggered animations. Under the hood it uses hardware-accelerated CSS transforms for 60fps performance.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install framer-motion`,
      explanation:
        'Framer Motion has no peer dependencies besides React. It ships with TypeScript types built in.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Motion Components and the animate Prop',
      code: `import { motion } from 'framer-motion';

// motion.div, motion.span, motion.button, motion.li, etc.
// They are drop-in replacements for HTML elements with animation superpowers.

function FadeInCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        padding: 20,
        borderRadius: 12,
        background: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    >
      <h2>Welcome!</h2>
      <p>This card faded in and slid up on mount.</p>
    </motion.div>
  );
}

// Animate multiple properties with keyframes
function PulsingDot() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        backgroundColor: ['#3b82f6', '#8b5cf6', '#3b82f6'],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        width: 20,
        height: 20,
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
      }}
    />
  );
}`,
      explanation:
        'motion.div (and friends) accept initial (starting state), animate (target state), and transition (how to get there) props. Framer Motion animates between them automatically. You can animate CSS properties like opacity, scale, x, y, rotate, backgroundColor, and more. Array values create keyframe animations.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Variants — Orchestrating Complex Animations',
      code: `import { motion } from 'framer-motion';

// Define named animation states
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,  // delay between each child animation
      delayChildren: 0.2,    // delay before first child starts
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100 },
  },
};

function AnimatedList({ items }) {
  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ listStyle: 'none', padding: 0 }}
    >
      {items.map((item) => (
        <motion.li
          key={item.id}
          variants={itemVariants}
          style={{
            padding: '12px 16px',
            marginBottom: 8,
            background: '#f3f4f6',
            borderRadius: 8,
          }}
        >
          {item.text}
        </motion.li>
      ))}
    </motion.ul>
  );
}

// Usage
// <AnimatedList items={[
//   { id: 1, text: 'Learn React' },
//   { id: 2, text: 'Learn Framer Motion' },
//   { id: 3, text: 'Build something cool' },
// ]} />`,
      explanation:
        'Variants let you define named animation states (like "hidden" and "visible") as objects. The parent passes initial and animate as strings, and children automatically inherit those states. staggerChildren creates a cascading effect where each child animates one after another. This pattern is much cleaner than managing individual delays.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Gestures — whileHover and whileTap',
      code: `import { motion } from 'framer-motion';

function InteractiveButton({ children, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      style={{
        padding: '12px 24px',
        borderRadius: 8,
        border: 'none',
        background: '#6366f1',
        color: 'white',
        fontSize: 16,
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      {children}
    </motion.button>
  );
}

// Card with hover lift effect
function HoverCard({ title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
      }}
      transition={{ type: 'spring', stiffness: 300 }}
      style={{
        padding: 24,
        borderRadius: 12,
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        cursor: 'pointer',
      }}
    >
      <h3>{title}</h3>
      <p style={{ color: '#6b7280' }}>{description}</p>
    </motion.div>
  );
}

// Draggable element with constraints
function DraggableBox() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -100, right: 100, top: -50, bottom: 50 }}
      whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
      style={{
        width: 100,
        height: 100,
        borderRadius: 16,
        background: '#8b5cf6',
        cursor: 'grab',
      }}
    />
  );
}`,
      explanation:
        'whileHover and whileTap apply animations during those gesture states and automatically reverse when the gesture ends. drag enables drag-and-drop with optional constraints. Spring physics (type: "spring") give a natural, bouncy feel. Stiffness controls how snappy the animation is, and damping controls how quickly it settles.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'AnimatePresence — Animating Exits',
      code: `import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

function NotificationList() {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'New message received' },
    { id: 2, message: 'File uploaded successfully' },
    { id: 3, message: 'Settings updated' },
  ]);

  function dismiss(id) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  function addNotification() {
    const id = Date.now();
    setNotifications((prev) => [
      ...prev,
      { id, message: \`Notification #\${id}\` },
    ]);
  }

  return (
    <div style={{ maxWidth: 400 }}>
      <button onClick={addNotification}>Add Notification</button>

      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 100, height: 0 }}
            animate={{ opacity: 1, x: 0, height: 'auto' }}
            exit={{ opacity: 0, x: -100, height: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            style={{
              padding: 16,
              margin: '8px 0',
              background: '#eef2ff',
              borderRadius: 8,
              display: 'flex',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}
          >
            <span>{n.message}</span>
            <button onClick={() => dismiss(n.id)}>x</button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}`,
      explanation:
        'AnimatePresence detects when children are removed from the React tree and plays their exit animation before actually removing them from the DOM. Without AnimatePresence, removed elements disappear instantly. The exit prop defines the leaving animation. Each child must have a unique key so Framer Motion can track additions and removals.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Layout Animations',
      code: `import { motion, LayoutGroup } from 'framer-motion';
import { useState } from 'react';

function ExpandableCards() {
  const [expandedId, setExpandedId] = useState(null);

  const cards = [
    { id: 1, title: 'React', desc: 'A library for building user interfaces with components.' },
    { id: 2, title: 'Vite', desc: 'A fast build tool that leverages native ES modules.' },
    { id: 3, title: 'TypeScript', desc: 'A typed superset of JavaScript for safer code.' },
  ];

  return (
    <LayoutGroup>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {cards.map((card) => (
          <motion.div
            key={card.id}
            layout
            onClick={() =>
              setExpandedId(expandedId === card.id ? null : card.id)
            }
            style={{
              padding: 20,
              borderRadius: 12,
              background: '#f9fafb',
              cursor: 'pointer',
              width: expandedId === card.id ? '100%' : 'calc(33% - 8px)',
              overflow: 'hidden',
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          >
            <motion.h3 layout="position">{card.title}</motion.h3>
            {expandedId === card.id && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {card.desc}
              </motion.p>
            )}
          </motion.div>
        ))}
      </div>
    </LayoutGroup>
  );
}`,
      explanation:
        'The layout prop tells Framer Motion to animate any CSS layout change (size, position) automatically. When a card expands from 33% to 100% width, Framer Motion smoothly animates the transition using the FLIP technique. LayoutGroup coordinates animations between siblings so they move together. layout="position" animates only position, not size.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Spring vs Tween Transitions',
      code: `import { motion } from 'framer-motion';

// Spring — physics-based, natural feel (default)
function SpringExample() {
  return (
    <motion.div
      animate={{ x: 200 }}
      transition={{
        type: 'spring',
        stiffness: 100,  // higher = snappier
        damping: 10,     // higher = less bounce
        mass: 1,         // higher = heavier/slower
      }}
      style={{ width: 50, height: 50, background: '#3b82f6', borderRadius: 8 }}
    />
  );
}

// Tween — time-based, predictable duration
function TweenExample() {
  return (
    <motion.div
      animate={{ x: 200 }}
      transition={{
        type: 'tween',
        duration: 0.5,
        ease: 'easeInOut',   // or 'linear', 'easeIn', 'easeOut'
      }}
      style={{ width: 50, height: 50, background: '#10b981', borderRadius: 8 }}
    />
  );
}

// Different transitions per property
function MixedTransition() {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      transition={{
        opacity: { duration: 0.3 },
        y: { type: 'spring', stiffness: 200 },
        scale: { type: 'spring', stiffness: 300, damping: 15 },
      }}
      style={{ width: 100, height: 100, background: '#8b5cf6', borderRadius: 12 }}
    />
  );
}`,
      explanation:
        'Spring animations use physics simulation — they have no fixed duration and feel natural. Increase stiffness for snappy animations, decrease damping for more bounce. Tween animations have a fixed duration and use easing curves. You can define different transition types per property for fine-tuned control. Spring is the default and recommended for most UI animations.',
    },
    {
      type: 'tip',
      body: 'Always use the layout prop instead of manually animating width/height. Layout animations use CSS transforms under the hood (GPU accelerated, 60fps) rather than triggering actual browser layout recalculations, which are much more performant.',
    },
    {
      type: 'warning',
      body: 'AnimatePresence requires direct children to have a unique key prop. If you wrap motion elements in other components, make sure the key is on the direct child of AnimatePresence, not on an inner element. Missing or duplicate keys will cause exit animations to break.',
    },
  ],
  quiz: [
    {
      id: 'framer-q1',
      difficulty: 'basic',
      question: 'What is a motion component in Framer Motion?',
      options: [
        'A special React component you download separately',
        'A drop-in replacement for HTML elements (motion.div, motion.button) with animation capabilities',
        'A CSS animation class that you apply to elements',
        'A React hook for managing animation state',
      ],
      correctIndex: 1,
      explanation:
        'Motion components like motion.div and motion.span are enhanced versions of regular HTML elements. They accept animation props like initial, animate, exit, whileHover, and transition, while still supporting all standard HTML attributes.',
    },
    {
      id: 'framer-q2',
      difficulty: 'intermediate',
      question: 'What does AnimatePresence do?',
      options: [
        'It detects when components are first added to the screen',
        'It enables exit animations to play when a component is removed from the React tree',
        'It provides a context for sharing animation state between components',
        'It preloads animations so they start faster',
      ],
      correctIndex: 1,
      explanation:
        'AnimatePresence watches its direct children and delays their removal from the DOM until exit animations complete. Without it, React removes elements instantly, giving no opportunity for an exit animation to play.',
    },
    {
      id: 'framer-q3',
      difficulty: 'intermediate',
      question: 'What does staggerChildren do in a parent variant?',
      options: [
        'It makes children animate in random order',
        'It adds an incremental delay between each child\'s animation start time',
        'It reverses the animation direction for every other child',
        'It groups children into batches for simultaneous animation',
      ],
      correctIndex: 1,
      explanation:
        'staggerChildren adds an incremental delay between each child animation. A value of 0.1 means the first child starts immediately, the second at 0.1s, the third at 0.2s, creating a cascading wave effect.',
    },
    {
      id: 'framer-q4',
      difficulty: 'advanced',
      question: 'What is the difference between spring and tween transitions?',
      options: [
        'Spring is for colors, tween is for positions',
        'Spring uses physics simulation with no fixed duration; tween uses a fixed duration with easing curves',
        'Spring only works with whileHover, tween works with all props',
        'Spring is slower but smoother, tween is faster but choppy',
      ],
      correctIndex: 1,
      explanation:
        'Spring transitions simulate physics (stiffness, damping, mass) and naturally settle without a predefined duration. Tween transitions run for a fixed time using easing functions. Spring feels more natural for UI interactions, while tween is useful when you need precise, predictable timing.',
    },
  ],
};

export default topic;
