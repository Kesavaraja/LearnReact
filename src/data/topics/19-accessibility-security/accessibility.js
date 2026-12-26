const topic = {
  id: 'accessibility',
  title: 'Accessibility (a11y) in React',
  section: 'accessibility-security',
  sectionTitle: 'Accessibility & Security',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Accessibility (<strong>a11y</strong>) is a core frontend interview topic. Interviewers expect you to know <strong>semantic HTML</strong>, <strong>keyboard navigation</strong>, <strong>focus management</strong>, and <strong>ARIA attributes</strong>—not just for compliance, but because accessible UIs also make React Testing Library tests cleaner.',
    },
    {
      type: 'text',
      body: '<strong>First Rule of ARIA:</strong> Do not use ARIA if a native HTML element already provides the semantics and keyboard behavior! Always prefer <code>&lt;button&gt;</code> over <code>&lt;div role="button"&gt;</code>, and <code>&lt;a href="..."&gt;</code> over <code>&lt;span onClick={...}&gt;</code>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Accessible Dialog: Focus Management, Escape Key & ARIA',
      code: `import { useEffect, useRef } from 'react';

function AccessibleModal({ isOpen, onClose, title, children }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    // 1. Remember where focus was before opening
    previousFocusRef.current = document.activeElement;
    // 2. Move focus inside the modal
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      // 3. Restore focus when modal closes!
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <h2 id="modal-title">{title}</h2>
      {children}
      <button ref={closeBtnRef} onClick={onClose}>
        Close
      </button>
    </div>
  );
}`,
      explanation: 'Restoring focus to the trigger button on close, supporting Escape, and using role="dialog" + aria-modal="true" + aria-labelledby are the exact details interviewers look for in modal/dropdown questions.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Live Regions & Accessible Icon Buttons',
      code: `// 1. Icon-only buttons MUST have an accessible name
<button aria-label="Delete item" onClick={handleDelete}>
  <TrashIcon aria-hidden="true" />
</button>

// 2. Announce dynamic status updates (toasts, search result counts) to screen readers
<div role="status" aria-live="polite">
  {results.length} results found
</div>`,
      explanation: 'aria-hidden="true" hides decorative icons from screen readers, while aria-label provides the spoken button name. aria-live="polite" announces dynamic updates without interrupting the user.',
    },
    {
      type: 'tip',
      body: 'Tooling: Add eslint-plugin-jsx-a11y to catch missing alt text, clickable <div>s without keyboard handlers, and invalid ARIA roles during development, plus axe-core / @axe-core/playwright in CI.',
    },
  ],
  quiz: [
    {
      id: 'a11y-q1',
      difficulty: 'beginner',
      question: 'Why should you use <button> instead of <div onClick={...}> for clickable actions?',
      options: [
        'Buttons render faster in the Virtual DOM',
        '<button> gives built-in keyboard focus (Tab), Enter/Space activation, and screen-reader "button" role',
        '<div> does not support onClick in React 19',
        'Buttons automatically prevent form submission',
      ],
      correctIndex: 1,
      explanation: 'Native <button> elements include focusability, Enter/Space key support, disabled semantics, and the button role out of the box.',
    },
    {
      id: 'a11y-q2',
      difficulty: 'intermediate',
      question: 'What should happen to keyboard focus when an accessible modal closes?',
      options: [
        'Focus should be blurred to document.body',
        'Focus should return to the element that originally opened the modal',
        'Focus should jump to the top of the page',
        'Focus does not matter after closing',
      ],
      correctIndex: 1,
      explanation: 'Returning focus to the trigger element keeps keyboard and screen-reader users oriented in the page.',
    },
    {
      id: 'a11y-q3',
      difficulty: 'intermediate',
      question: 'How do you make an icon-only button accessible to screen readers?',
      options: [
        'Add a title attribute only',
        'Add aria-label="..." on the <button> and aria-hidden="true" on the decorative SVG',
        'Wrap it in a <span>',
        'Use tabindex="-1"',
      ],
      correctIndex: 1,
      explanation: 'aria-label provides the accessible name for the button, and aria-hidden="true" prevents the screen reader from reading raw SVG paths.',
    },
    {
      id: 'a11y-q4',
      difficulty: 'intermediate',
      question: 'Which attribute announces dynamic toast or search-count updates to screen readers without interrupting them?',
      options: [
        'aria-modal="true"',
        'aria-live="polite"',
        'tabindex="0"',
        'aria-disabled="true"',
      ],
      correctIndex: 1,
      explanation: 'aria-live="polite" instructs assistive technologies to announce text changes when the user is idle.',
    },
  ],
};

export default topic;
