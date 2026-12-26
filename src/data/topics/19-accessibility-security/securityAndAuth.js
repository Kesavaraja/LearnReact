const topic = {
  id: 'security-and-auth',
  title: 'Security (XSS, CSRF) & Auth Patterns',
  section: 'accessibility-security',
  sectionTitle: 'Accessibility & Security',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'Frontend security questions in React interviews focus on <strong>Cross-Site Scripting (XSS)</strong>, <strong>Cross-Site Request Forgery (CSRF)</strong>, and <strong>where to store authentication tokens</strong>.',
    },
    {
      type: 'text',
      body: '<strong>XSS in React:</strong> JSX automatically escapes strings rendered inside <code>{value}</code>, protecting against basic HTML injection. However, React does <strong>NOT</strong> protect you in two common cases:\n1. <code>dangerouslySetInnerHTML={{ __html: userInput }}</code> — always sanitize with <code>DOMPurify.sanitize()</code> first.\n2. Dynamic <code>href={userUrl}</code> — an attacker can pass <code>javascript:alert(1)</code>! Always validate that URLs start with <code>https://</code> or <code>http://</code>.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Preventing XSS in HTML & URLs',
      code: `import DOMPurify from 'dompurify';

// 1. Safe raw HTML rendering
function RichBio({ html }) {
  const cleanHtml = DOMPurify.sanitize(html);
  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
}

// 2. Safe external link validation (blocks javascript: URLs!)
function SafeLink({ url, children }) {
  const isSafe = /^https?:\\/\\//i.test(url);
  if (!isSafe) return <span>{children}</span>;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}`,
      explanation: 'DOMPurify strips <script> tags and inline event handlers (like onerror=...). Validating URL protocols prevents javascript: URI execution on click.',
    },
    {
      type: 'text',
      body: '<strong>Auth Token Storage (Classic Interview Question):</strong>\n• <strong>localStorage / sessionStorage:</strong> Accessible to any JavaScript running on the page (vulnerable to XSS!).\n• <strong>HttpOnly, Secure, SameSite=Lax/Strict Cookies:</strong> Inaccessible to JavaScript (immune to XSS token theft), sent automatically by the browser. Pair with <code>SameSite</code> cookies and/or CSRF tokens to protect against CSRF.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Protected Route & Token Refresh Pattern',
      code: `import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function ProtectedRoute({ requiredRole }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}`,
      explanation: 'Always remember: client-side route guards are for UX only. Real authorization must always be enforced on the backend API.',
    },
  ],
  quiz: [
    {
      id: 'sec-q1',
      difficulty: 'intermediate',
      question: 'Which JSX pattern can still cause an XSS vulnerability even though React escapes text by default?',
      options: [
        'Rendering {user.name} inside a <p> tag',
        'Passing an unvalidated user string into <a href={userInput}> (e.g., "javascript:...")',
        'Using CSS Modules',
        'Passing props to a child component',
      ],
      correctIndex: 1,
      explanation: 'React escapes text content, but an href starting with javascript: executes arbitrary JS when clicked unless you validate the URL protocol.',
    },
    {
      id: 'sec-q2',
      difficulty: 'intermediate',
      question: 'Why are HttpOnly cookies generally preferred over localStorage for storing refresh/session tokens?',
      options: [
        'HttpOnly cookies have unlimited storage size',
        'HttpOnly cookies cannot be read by JavaScript, protecting tokens from XSS theft',
        'localStorage does not work in Chrome',
        'HttpOnly cookies automatically encrypt JSON',
      ],
      correctIndex: 1,
      explanation: 'If an XSS script runs on your page, it can read localStorage directly, whereas HttpOnly cookies are invisible to document.cookie and JS.',
    },
    {
      id: 'sec-q3',
      difficulty: 'beginner',
      question: 'What should you always do before passing user-supplied HTML to dangerouslySetInnerHTML?',
      options: [
        'Wrap it in JSON.stringify()',
        'Sanitize it using a library like DOMPurify',
        'Store it in useRef',
        'Encode it with btoa()',
      ],
      correctIndex: 1,
      explanation: 'DOMPurify strips malicious scripts, iframes, and inline event handlers while keeping safe markup.',
    },
    {
      id: 'sec-q4',
      difficulty: 'intermediate',
      question: 'Which cookie attribute helps mitigate Cross-Site Request Forgery (CSRF) attacks?',
      options: ['SameSite=Lax or SameSite=Strict', 'Max-Age=0', 'Domain=*', 'Path=/'],
      correctIndex: 0,
      explanation: 'SameSite restricts when cookies are sent on cross-site requests, mitigating CSRF.',
    },
  ],
};

export default topic;
