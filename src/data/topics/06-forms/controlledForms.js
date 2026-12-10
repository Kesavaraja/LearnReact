const topic = {
  id: 'controlled-forms',
  title: 'Controlled Forms',
  section: 'forms',
  sectionTitle: 'Forms',
  difficulty: 'beginner',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'In controlled forms, every form input\'s value is driven by React state. The component state is the single source of truth — each input has a value prop tied to state and an onChange handler that updates it. This gives you complete control over the form data at every moment, enabling real-time validation, conditional rendering, input formatting, and dynamic form behavior.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Controlled Form',
      code: `import { useState } from 'react';

function SignupForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Generic handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Password"
      />
      <input
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm Password"
      />
      <button type="submit">Sign Up</button>
    </form>
  );
}`,
      explanation:
        'Using a single state object and a generic handleChange function keeps the code DRY. The computed property name [name] dynamically updates the correct field based on the input\'s name attribute.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Controlled Select, Checkbox, and Radio',
      code: `import { useState } from 'react';

function PreferencesForm() {
  const [prefs, setPrefs] = useState({
    role: 'developer',
    newsletter: false,
    experience: 'junior',
    interests: [],
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPrefs((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleMultiCheckbox = (e) => {
    const { value, checked } = e.target;
    setPrefs((prev) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, value]
        : prev.interests.filter((i) => i !== value),
    }));
  };

  return (
    <form>
      {/* Controlled Select */}
      <select name="role" value={prefs.role} onChange={handleChange}>
        <option value="developer">Developer</option>
        <option value="designer">Designer</option>
        <option value="manager">Manager</option>
      </select>

      {/* Controlled Checkbox */}
      <label>
        <input
          type="checkbox"
          name="newsletter"
          checked={prefs.newsletter}
          onChange={handleChange}
        />
        Subscribe to newsletter
      </label>

      {/* Controlled Radio Buttons */}
      <fieldset>
        <legend>Experience Level</legend>
        {['junior', 'mid', 'senior'].map((level) => (
          <label key={level}>
            <input
              type="radio"
              name="experience"
              value={level}
              checked={prefs.experience === level}
              onChange={handleChange}
            />
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </label>
        ))}
      </fieldset>

      {/* Multiple Checkboxes */}
      <fieldset>
        <legend>Interests</legend>
        {['React', 'Vue', 'Angular', 'Svelte'].map((fw) => (
          <label key={fw}>
            <input
              type="checkbox"
              value={fw}
              checked={prefs.interests.includes(fw)}
              onChange={handleMultiCheckbox}
            />
            {fw}
          </label>
        ))}
      </fieldset>
    </form>
  );
}`,
      explanation:
        'Checkboxes use the checked prop (not value) and need special handling. Radio buttons share the same name and use checked to determine which is selected. Multi-select checkboxes manage an array in state, adding or removing values on toggle.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Real-Time Validation',
      code: `import { useState } from 'react';

function ValidatedForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (name, value) => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value))
          return 'Invalid email format';
        return '';
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 8) return 'Must be at least 8 characters';
        if (!/[A-Z]/.test(value)) return 'Must contain an uppercase letter';
        if (!/[0-9]/.test(value)) return 'Must contain a number';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Validate on change only if field has been touched
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      email: validate('email', form.email),
      password: validate('password', form.password),
    };
    setErrors(newErrors);
    setTouched({ email: true, password: true });

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (!hasErrors) {
      console.log('Valid form:', form);
    }
  };

  const isValid = !errors.email && !errors.password && form.email && form.password;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={errors.email ? 'input-error' : ''}
        />
        {touched.email && errors.email && (
          <span className="error">{errors.email}</span>
        )}
      </div>

      <div>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          onBlur={handleBlur}
          className={errors.password ? 'input-error' : ''}
        />
        {touched.password && errors.password && (
          <span className="error">{errors.password}</span>
        )}
      </div>

      <button type="submit" disabled={!isValid}>Submit</button>
    </form>
  );
}`,
      explanation:
        'This pattern tracks three pieces of state: form values, errors, and which fields have been touched. Validation runs on blur (first interaction) and then on every change. Errors only display for touched fields, avoiding premature error messages.',
    },
    {
      type: 'warning',
      body: 'Controlled forms re-render the component on every keystroke. For large forms with many fields, this can cause performance issues. Consider using useReducer instead of useState for complex form state, or use a form library like React Hook Form that minimizes re-renders.',
    },
    {
      type: 'tip',
      body: 'For multi-step forms or wizard patterns, keep the form state in a parent component or context and pass it to each step. This ensures data is preserved when navigating between steps and allows a final review step before submission.',
    },
  ],
  quiz: [
    {
      id: 'ctrl-forms-q1',
      difficulty: 'basic',
      question: 'What makes a form input "controlled" in React?',
      options: [
        'The input is wrapped in a <form> element',
        'The input\'s value is driven by React state via the value prop and updated via onChange',
        'The input has a ref attached to it',
        'The input uses the defaultValue prop',
      ],
      correctIndex: 1,
      explanation:
        'A controlled input has its value prop set from React state and an onChange handler that updates that state. React state becomes the single source of truth for the input\'s value.',
    },
    {
      id: 'ctrl-forms-q2',
      difficulty: 'intermediate',
      question:
        'How do you handle a checkbox input differently from a text input in a controlled form?',
      options: [
        'Checkboxes use the checked prop instead of value, and you read e.target.checked instead of e.target.value',
        'Checkboxes do not support controlled mode in React',
        'You use defaultChecked instead of onChange for checkboxes',
        'Checkboxes require a separate state management approach',
      ],
      correctIndex: 0,
      explanation:
        'Checkbox inputs use the checked prop (boolean) instead of value. In the onChange handler, you read e.target.checked to get the boolean state. The type check (e.target.type === "checkbox") lets you handle both input types with a single handler.',
    },
    {
      id: 'ctrl-forms-q3',
      difficulty: 'intermediate',
      question: 'What is the purpose of tracking "touched" state in form validation?',
      options: [
        'It improves form submission speed',
        'It prevents the form from submitting until all fields are touched',
        'It shows validation errors only after the user has interacted with a field, avoiding premature error messages',
        'It is required by React for controlled inputs to work',
      ],
      correctIndex: 2,
      explanation:
        'Tracking touched state ensures error messages only appear after the user has interacted with a field (usually on blur). Without it, error messages would show immediately on mount, which is a poor user experience.',
    },
    {
      id: 'ctrl-forms-q4',
      difficulty: 'advanced',
      question:
        'What is the performance concern with controlled forms, and what approach can mitigate it?',
      options: [
        'Controlled forms use too much memory; use sessionStorage instead',
        'Every keystroke triggers a state update and re-render; form libraries like React Hook Form use uncontrolled inputs internally to minimize re-renders',
        'Controlled forms block the main thread; use Web Workers for validation',
        'React limits controlled inputs to 100 state updates per second',
      ],
      correctIndex: 1,
      explanation:
        'Each keystroke in a controlled input triggers setState and a component re-render. In large forms, this means many fields re-render on every keystroke. Libraries like React Hook Form use uncontrolled inputs with refs internally, only updating state when needed, drastically reducing re-renders.',
    },
  ],
};

export default topic;
