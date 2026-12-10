const topic = {
  id: 'uncontrolled-forms',
  title: 'Uncontrolled Forms',
  section: 'forms',
  sectionTitle: 'Forms',
  difficulty: 'beginner',
  estimatedMinutes: 20,
  content: [
    {
      type: 'text',
      body: 'Uncontrolled forms let the DOM handle form state rather than React. Instead of setting value and onChange on every input, you use refs or the FormData API to read values when you need them (typically on submit). This approach avoids re-renders on every keystroke, making it suitable for simple forms, file uploads, or integrations with non-React libraries.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Uncontrolled Form with useRef',
      code: `import { useRef } from 'react';

function ContactForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      message: messageRef.current.value,
    };

    console.log('Submitting:', data);

    // Optionally reset the form
    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} type="text" defaultValue="" placeholder="Name" />
      <input ref={emailRef} type="email" defaultValue="" placeholder="Email" />
      <textarea ref={messageRef} defaultValue="" placeholder="Message" />
      <button type="submit">Send</button>
    </form>
  );
}`,
      explanation:
        'Each input uses a ref instead of state. defaultValue sets the initial value without making the input controlled. Values are read from refs only on submit, so no re-renders occur during typing. The form\'s reset() method clears all inputs.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'FormData API (No Refs Needed)',
      code: `function RegistrationForm() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // FormData reads all named inputs from the form element
    const formData = new FormData(e.target);

    // Convert to plain object
    const data = Object.fromEntries(formData);
    console.log(data);
    // { firstName: "Jane", lastName: "Doe", role: "developer", terms: "on" }

    // Access individual values
    const firstName = formData.get('firstName');
    const role = formData.get('role');

    // Get all values for multi-select/checkbox groups
    const skills = formData.getAll('skills');
    console.log('Skills:', skills); // ["react", "node"]
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" placeholder="First Name" />
      <input name="lastName" placeholder="Last Name" />

      <select name="role">
        <option value="developer">Developer</option>
        <option value="designer">Designer</option>
      </select>

      <fieldset>
        <legend>Skills</legend>
        <label>
          <input type="checkbox" name="skills" value="react" /> React
        </label>
        <label>
          <input type="checkbox" name="skills" value="node" /> Node
        </label>
        <label>
          <input type="checkbox" name="skills" value="python" /> Python
        </label>
      </fieldset>

      <label>
        <input type="checkbox" name="terms" /> Accept Terms
      </label>

      <button type="submit">Register</button>
    </form>
  );
}`,
      explanation:
        'The FormData API collects all named form elements automatically. No refs or state needed. Use formData.get(name) for single values and formData.getAll(name) for checkbox groups or multi-selects. Object.fromEntries converts it to a plain object.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'File Upload (Always Uncontrolled)',
      code: `import { useRef } from 'react';

function FileUpload() {
  const fileRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = fileRef.current.files[0];
    if (!file) return;

    console.log('File:', file.name, file.size, file.type);

    // Upload with FormData
    const formData = new FormData();
    formData.append('avatar', file);
    formData.append('userId', '123');

    fetch('/api/upload', {
      method: 'POST',
      body: formData, // Don't set Content-Type — browser sets it with boundary
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
      />
      <button type="submit">Upload</button>
    </form>
  );
}

// Multiple files with FormData API (no ref needed)
function MultiFileUpload() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const files = formData.getAll('documents');
    console.log(\`Uploading \${files.length} files\`);

    fetch('/api/upload-multiple', {
      method: 'POST',
      body: formData,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" name="documents" multiple />
      <button type="submit">Upload Files</button>
    </form>
  );
}`,
      explanation:
        'File inputs are inherently uncontrolled because their value is read-only for security reasons. Access selected files via ref.current.files or FormData. When using FormData for uploads, do not set the Content-Type header — the browser adds the correct multipart boundary automatically.',
    },
    {
      type: 'text',
      body: 'When to use uncontrolled forms: simple forms where you only need data on submit, file inputs, forms with many fields where re-render performance matters, integrating with third-party DOM libraries, or quick prototypes. When to avoid them: when you need real-time validation, conditional field rendering, input formatting, or dynamic form behavior that depends on current values.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Validation with Uncontrolled Forms',
      code: `import { useRef, useState } from 'react';

function ValidatedUncontrolledForm() {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});

  const validate = (formData) => {
    const errors = {};
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email) errors.email = 'Email is required';
    else if (!/\\S+@\\S+\\.\\S+/.test(email)) errors.email = 'Invalid email';

    if (!password) errors.password = 'Password is required';
    else if (password.length < 8) errors.password = 'Min 8 characters';

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const data = Object.fromEntries(formData);
    console.log('Valid submission:', data);
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <div>
        <input name="email" type="email" placeholder="Email" />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div>
        <input name="password" type="password" placeholder="Password" />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}`,
      explanation:
        'Validation in uncontrolled forms happens on submit rather than in real-time. You read all values at once via FormData, validate them, and set error state if needed. This is simpler but provides a less interactive experience than controlled form validation.',
    },
    {
      type: 'tip',
      body: 'You can also use native HTML5 validation attributes (required, minLength, pattern, type="email") on uncontrolled inputs. The browser handles validation automatically and shows built-in error messages. Use the noValidate attribute on the form element to disable native validation if you want custom error handling.',
    },
  ],
  quiz: [
    {
      id: 'unctrl-q1',
      difficulty: 'basic',
      question: 'How do you set an initial value for an uncontrolled input without making it controlled?',
      options: [
        'Use the value prop',
        'Use the defaultValue prop',
        'Use the initialValue prop',
        'Set the value in the onChange handler',
      ],
      correctIndex: 1,
      explanation:
        'defaultValue sets the initial value of an uncontrolled input. Using value would make it controlled (requiring onChange). defaultValue is only read on the initial render.',
    },
    {
      id: 'unctrl-q2',
      difficulty: 'intermediate',
      question: 'What is the advantage of using the FormData API over refs for uncontrolled forms?',
      options: [
        'FormData provides real-time validation',
        'FormData automatically collects all named inputs without needing individual refs for each field',
        'FormData makes inputs controlled automatically',
        'FormData works only with class components',
      ],
      correctIndex: 1,
      explanation:
        'FormData reads all named inputs from a form element at once with new FormData(formElement). No refs needed, regardless of how many fields the form has. It also handles file inputs, checkboxes, and multi-selects correctly.',
    },
    {
      id: 'unctrl-q3',
      difficulty: 'intermediate',
      question: 'Why should you NOT set the Content-Type header when uploading files with FormData via fetch?',
      options: [
        'Content-Type is not required for POST requests',
        'The browser automatically sets the correct Content-Type with the multipart boundary string',
        'FormData only supports GET requests',
        'Setting Content-Type causes a CORS error',
      ],
      correctIndex: 1,
      explanation:
        'When using FormData with fetch, the browser sets Content-Type to "multipart/form-data" and appends the boundary string needed to parse the multipart body. Manually setting Content-Type overrides this and omits the boundary, causing the server to fail to parse the upload.',
    },
    {
      id: 'unctrl-q4',
      difficulty: 'advanced',
      question: 'When would you prefer an uncontrolled form over a controlled one in a production application?',
      options: [
        'When you need to validate input on every keystroke',
        'When you need to format input values in real-time',
        'When the form is simple, only needs data on submit, and you want to avoid re-renders on every keystroke',
        'When you need to dynamically show or hide fields based on other inputs',
      ],
      correctIndex: 2,
      explanation:
        'Uncontrolled forms are ideal when you only need the final values at submission time and don\'t need real-time validation, formatting, or conditional rendering. They avoid the re-render overhead of controlled forms, which matters for large forms.',
    },
  ],
};

export default topic;
