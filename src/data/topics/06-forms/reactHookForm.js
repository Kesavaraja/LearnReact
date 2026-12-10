const topic = {
  id: 'react-hook-form',
  title: 'React Hook Form',
  section: 'forms',
  sectionTitle: 'Forms',
  difficulty: 'intermediate',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'React Hook Form is a performant form library that leverages uncontrolled inputs internally to minimize re-renders. It provides a simple hook-based API for registration, validation, submission, and error handling. Unlike fully controlled approaches, React Hook Form only re-renders components when necessary, making it ideal for large or complex forms.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Setup with register and handleSubmit',
      code: `import { useForm } from 'react-hook-form';

function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    // data is already validated and typed
    console.log(data);
    // { username: "john", email: "john@example.com", password: "secret123" }
    await submitToAPI(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input
          {...register('username', {
            required: 'Username is required',
            minLength: { value: 3, message: 'Min 3 characters' },
          })}
          placeholder="Username"
        />
        {errors.username && (
          <span className="error">{errors.username.message}</span>
        )}
      </div>

      <div>
        <input
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/,
              message: 'Invalid email format',
            },
          })}
          placeholder="Email"
        />
        {errors.email && (
          <span className="error">{errors.email.message}</span>
        )}
      </div>

      <div>
        <input
          type="password"
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 8, message: 'Min 8 characters' },
            validate: {
              hasUpperCase: (v) =>
                /[A-Z]/.test(v) || 'Must have an uppercase letter',
              hasNumber: (v) =>
                /[0-9]/.test(v) || 'Must have a number',
            },
          })}
          placeholder="Password"
        />
        {errors.password && (
          <span className="error">{errors.password.message}</span>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Sign Up'}
      </button>
    </form>
  );
}`,
      explanation:
        'register connects an input to the form. It returns ref, name, onChange, and onBlur props (spread with {...register}). Validation rules are passed as the second argument. handleSubmit wraps your onSubmit function, running validation first. Errors are in formState.errors.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Validation Rules',
      code: `// All built-in validation rules
<input
  {...register('fieldName', {
    required: 'This field is required',
    min: { value: 0, message: 'Must be positive' },
    max: { value: 100, message: 'Max 100' },
    minLength: { value: 3, message: 'Min 3 chars' },
    maxLength: { value: 50, message: 'Max 50 chars' },
    pattern: {
      value: /^[A-Za-z]+$/,
      message: 'Letters only',
    },
    // Custom validation — return true or error message
    validate: (value) => {
      if (value === 'admin') return 'Reserved username';
      return true;
    },
    // Multiple custom validators
    validate: {
      notAdmin: (v) => v !== 'admin' || 'Reserved username',
      noSpaces: (v) => !v.includes(' ') || 'No spaces allowed',
      // Async validation
      isUnique: async (v) => {
        const res = await fetch(\`/api/check-username?u=\${v}\`);
        const { available } = await res.json();
        return available || 'Username is taken';
      },
    },
  })}
/>`,
      explanation:
        'React Hook Form supports required, min, max, minLength, maxLength, and pattern as built-in rules. The validate option supports custom sync and async validators. Multiple validators can be provided as an object. Each returns true (valid) or a string error message.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'watch — Observing Field Values',
      code: `import { useForm } from 'react-hook-form';

function ShippingForm() {
  const { register, handleSubmit, watch } = useForm();

  // Watch a single field — triggers re-render when it changes
  const country = watch('country');
  const sameAsBilling = watch('sameAsBilling');

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <select {...register('country')}>
        <option value="">Select Country</option>
        <option value="US">United States</option>
        <option value="CA">Canada</option>
        <option value="UK">United Kingdom</option>
      </select>

      {/* Conditional field based on watched value */}
      {country === 'US' && (
        <select {...register('state')}>
          <option value="CA">California</option>
          <option value="NY">New York</option>
          <option value="TX">Texas</option>
        </select>
      )}

      {country === 'CA' && (
        <select {...register('province')}>
          <option value="ON">Ontario</option>
          <option value="BC">British Columbia</option>
        </select>
      )}

      <label>
        <input type="checkbox" {...register('sameAsBilling')} />
        Same as billing address
      </label>

      {!sameAsBilling && (
        <div>
          <input {...register('shippingAddress')} placeholder="Shipping Address" />
          <input {...register('shippingCity')} placeholder="City" />
        </div>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}`,
      explanation:
        'watch subscribes to field value changes and triggers a re-render. Use it for conditional rendering based on field values. watch() with no arguments watches all fields. watch("fieldName") watches a single field. Only the components using watch will re-render.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Controller for Third-Party UI Components',
      code: `import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import DatePicker from 'react-datepicker';

function EventForm() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      eventType: null,
      eventDate: null,
      rating: 3,
    },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      {/* Controller wraps components that don't expose ref */}
      <Controller
        name="eventType"
        control={control}
        rules={{ required: 'Event type is required' }}
        render={({ field }) => (
          <Select
            {...field}
            options={[
              { value: 'conference', label: 'Conference' },
              { value: 'workshop', label: 'Workshop' },
              { value: 'meetup', label: 'Meetup' },
            ]}
            placeholder="Select event type"
          />
        )}
      />
      {errors.eventType && <span>{errors.eventType.message}</span>}

      <Controller
        name="eventDate"
        control={control}
        rules={{ required: 'Date is required' }}
        render={({ field }) => (
          <DatePicker
            selected={field.value}
            onChange={field.onChange}
            placeholderText="Pick a date"
          />
        )}
      />
      {errors.eventDate && <span>{errors.eventDate.message}</span>}

      {/* Controller for custom slider */}
      <Controller
        name="rating"
        control={control}
        render={({ field }) => (
          <div>
            <input
              type="range"
              min={1}
              max={5}
              {...field}
              onChange={(e) => field.onChange(parseInt(e.target.value, 10))}
            />
            <span>Rating: {field.value}</span>
          </div>
        )}
      />

      <button type="submit">Create Event</button>
    </form>
  );
}`,
      explanation:
        'Controller wraps third-party components (react-select, date pickers, sliders) that do not expose a ref for register. It provides field props (value, onChange, onBlur, ref) through a render function. Use the control object from useForm to connect the Controller.',
    },
    {
      type: 'warning',
      body: 'Do not mix register and Controller for the same field. Use register for native HTML inputs and Controller for third-party components that manage their own DOM. Using both will cause conflicts.',
    },
    {
      type: 'tip',
      body: 'React Hook Form integrates with schema validation libraries. Use @hookform/resolvers to connect Yup, Zod, or Joi: useForm({ resolver: zodResolver(schema) }). This centralizes validation logic in a schema instead of per-field rules.',
    },
  ],
  quiz: [
    {
      id: 'rhf-q1',
      difficulty: 'basic',
      question: 'What is the primary performance advantage of React Hook Form?',
      options: [
        'It uses Web Workers for form processing',
        'It uses uncontrolled inputs internally, minimizing re-renders to only when necessary',
        'It caches form values in localStorage',
        'It batches all state updates into a single render',
      ],
      correctIndex: 1,
      explanation:
        'React Hook Form uses uncontrolled inputs with refs internally. Unlike controlled forms that re-render on every keystroke, React Hook Form only triggers re-renders when specific watched values change or when form state (errors, isSubmitting) changes.',
    },
    {
      id: 'rhf-q2',
      difficulty: 'intermediate',
      question: 'What does the register function return when spread onto an input?',
      options: [
        'Only the name and ref props',
        'The name, ref, onChange, and onBlur props needed to connect the input to the form',
        'A value and onChange pair like useState',
        'An event listener that tracks input changes',
      ],
      correctIndex: 1,
      explanation:
        'register("fieldName") returns an object with name, ref, onChange, and onBlur props. Spreading these onto an input ({...register("name")}) connects it to React Hook Form\'s internal tracking system.',
    },
    {
      id: 'rhf-q3',
      difficulty: 'intermediate',
      question: 'When should you use Controller instead of register?',
      options: [
        'For all inputs to ensure consistent behavior',
        'Only for file inputs',
        'For third-party UI components that do not expose a ref for direct registration',
        'When you need async validation',
      ],
      correctIndex: 2,
      explanation:
        'Controller is needed for components like react-select, date pickers, or custom UI components that manage their own DOM and do not expose a ref that register can attach to. Native HTML inputs should use register directly.',
    },
    {
      id: 'rhf-q4',
      difficulty: 'advanced',
      question: 'How does the watch function impact React Hook Form\'s re-render optimization?',
      options: [
        'watch has no impact on re-renders',
        'watch causes the entire form to re-render on every keystroke in any field',
        'watch subscribes to specific field changes and triggers re-renders only in the component that calls it when those fields change',
        'watch disables the uncontrolled optimization for watched fields',
      ],
      correctIndex: 2,
      explanation:
        'watch opts specific fields into React\'s re-render cycle. Only the component calling watch will re-render when the watched field changes. This is a trade-off: you get reactivity for conditional rendering but lose some of the re-render optimization for those fields.',
    },
  ],
};

export default topic;
