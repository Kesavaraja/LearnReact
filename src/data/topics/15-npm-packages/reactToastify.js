const topic = {
  id: 'react-toastify',
  title: 'React Toastify',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'React Toastify is the most popular toast notification library for React. It provides a simple API to display non-blocking notifications that automatically dismiss themselves. Toast messages inform users about the result of an action — success, error, warning, or informational — without interrupting their workflow. The library handles positioning, animations, stacking, and auto-close out of the box.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install react-toastify`,
      explanation: 'Install the package. It includes its own CSS for styling the toast notifications.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Setup — Add ToastContainer to Your App',
      code: `import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <div>
      {/* Place ToastContainer once, usually in your root component */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"  // "light" | "dark" | "colored"
      />

      {/* Your app routes and components */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}`,
      explanation:
        'ToastContainer is the rendering target for all toasts. Place it once in your app, typically in the root component. The props configure default behavior — position, auto-close timing, theme, and interaction options. These defaults can be overridden per toast.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Toast Types and Basic Usage',
      code: `import { toast } from 'react-toastify';

function UserActions() {
  const handleSave = async () => {
    try {
      await saveUser(formData);
      toast.success('Profile saved successfully!');
    } catch (error) {
      toast.error('Failed to save profile. Please try again.');
    }
  };

  const handleWarning = () => {
    toast.warn('Your session expires in 5 minutes');
  };

  const handleInfo = () => {
    toast.info('New features are available. Check the changelog.');
  };

  const handleCustom = () => {
    // Default toast (no specific type)
    toast('Hello! This is a basic notification.');

    // With custom options
    toast.success('Saved!', {
      position: 'bottom-center',
      autoClose: 2000,
      hideProgressBar: true,
      icon: '🎉',
    });
  };

  return (
    <div>
      <button onClick={handleSave}>Save Profile</button>
      <button onClick={handleWarning}>Show Warning</button>
      <button onClick={handleInfo}>Show Info</button>
      <button onClick={handleCustom}>Custom Toast</button>
    </div>
  );
}`,
      explanation:
        'The toast function has methods for each type: toast.success(), toast.error(), toast.warn(), toast.info(), and the default toast(). Each accepts a message string and an optional config object to override the container defaults.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Positioning Options',
      code: `import { toast, Bounce, Slide, Zoom, Flip } from 'react-toastify';

// Six position options
toast.success('Top Right', { position: 'top-right' });
toast.success('Top Center', { position: 'top-center' });
toast.success('Top Left', { position: 'top-left' });
toast.success('Bottom Right', { position: 'bottom-right' });
toast.success('Bottom Center', { position: 'bottom-center' });
toast.success('Bottom Left', { position: 'bottom-left' });

// Transition animations
toast('Bounce animation', { transition: Bounce });  // Default
toast('Slide animation', { transition: Slide });
toast('Zoom animation', { transition: Zoom });
toast('Flip animation', { transition: Flip });`,
      explanation:
        'Toastify supports six positions and four built-in transition animations. Choose the position that works best for your layout — top-right is the most common. Transitions control how toasts enter and exit the screen.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Promise Toast — Track Async Operations',
      code: `import { toast } from 'react-toastify';

function FileUpload() {
  const handleUpload = async (file) => {
    // toast.promise shows loading, success, and error states automatically
    const result = await toast.promise(
      uploadFile(file),  // Pass the promise directly
      {
        pending: 'Uploading file...',
        success: 'File uploaded successfully! 🎉',
        error: 'Upload failed. Please try again.',
      }
    );

    return result;
  };

  // With dynamic messages based on the result
  const handleFetch = () => {
    toast.promise(
      fetch('/api/users').then((res) => res.json()),
      {
        pending: 'Loading users...',
        success: {
          render({ data }) {
            return \`Loaded \${data.length} users\`;
          },
        },
        error: {
          render({ data }) {
            return \`Error: \${data.message}\`;
          },
        },
      }
    );
  };

  return (
    <div>
      <input type="file" onChange={(e) => handleUpload(e.target.files[0])} />
      <button onClick={handleFetch}>Load Users</button>
    </div>
  );
}`,
      explanation:
        'toast.promise wraps an async operation and automatically shows a pending toast while loading, then transitions to success or error based on the result. The render functions in success and error receive the resolved data or rejected error, letting you create dynamic messages.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Custom Toast Content and Controlling Toasts',
      code: `import { toast } from 'react-toastify';

// Custom JSX content inside a toast
function NotificationToast({ userName, message }) {
  return (
    <div className="custom-toast">
      <strong>{userName}</strong>
      <p>{message}</p>
    </div>
  );
}

function showNotification(userName, message) {
  toast(<NotificationToast userName={userName} message={message} />, {
    autoClose: false,  // Don't auto-dismiss
    closeButton: true,
  });
}

// Controlling toasts by ID
function DataSync() {
  const startSync = () => {
    // Save the toast ID to update it later
    const toastId = toast.loading('Syncing data...');

    syncData()
      .then(() => {
        toast.update(toastId, {
          render: 'Sync complete!',
          type: 'success',
          isLoading: false,
          autoClose: 3000,
        });
      })
      .catch(() => {
        toast.update(toastId, {
          render: 'Sync failed!',
          type: 'error',
          isLoading: false,
          autoClose: 5000,
        });
      });
  };

  const dismissAll = () => {
    toast.dismiss();  // Dismiss all toasts
  };

  return (
    <div>
      <button onClick={startSync}>Sync Now</button>
      <button onClick={dismissAll}>Clear All</button>
    </div>
  );
}`,
      explanation:
        'Toasts can render custom JSX for rich content. toast.loading shows a spinner toast, and toast.update lets you transition it to success or error using its ID. toast.dismiss() clears all active toasts, or pass a specific ID to dismiss one.',
    },
    {
      type: 'tip',
      body: 'Use toast.promise for all async operations that the user initiates. It automatically handles the loading, success, and error states, providing clear feedback without any extra state management.',
    },
  ],
  quiz: [
    {
      id: 'rt-q1',
      difficulty: 'basic',
      question: 'What must you add to your root component for react-toastify to work?',
      options: [
        'A ToastProvider context wrapper',
        'A ToastContainer component and the CSS import',
        'A toast() call in useEffect',
        'A <script> tag linking to the toastify CDN',
      ],
      correctIndex: 1,
      explanation:
        'ToastContainer is the rendering target for all toast notifications. Place it once in your app and import the CSS file. Without it, toast() calls have nowhere to render.',
    },
    {
      id: 'rt-q2',
      difficulty: 'intermediate',
      question: 'What does toast.promise do?',
      options: [
        'Creates a promise that resolves when the toast is dismissed',
        'Wraps an async operation and automatically shows pending, success, and error states',
        'Promises to show the toast at a specific time',
        'Converts a callback-based API to a promise-based toast',
      ],
      correctIndex: 1,
      explanation:
        'toast.promise takes a promise and a config with pending, success, and error messages. It shows a loading toast while the promise is pending, then transitions to success or error based on the outcome.',
    },
    {
      id: 'rt-q3',
      difficulty: 'intermediate',
      question: 'How do you update an existing toast to change its content and type?',
      options: [
        'Call toast() again with the same message',
        'Save the toast ID from the initial call and use toast.update(id, newOptions)',
        'Use document.querySelector to modify the toast DOM element',
        'Toasts cannot be updated once displayed',
      ],
      correctIndex: 1,
      explanation:
        'toast(), toast.loading(), and other toast methods return a unique ID. Passing this ID to toast.update() lets you change the content, type, autoClose, and other options of an active toast in place.',
    },
  ],
};

export default topic;
