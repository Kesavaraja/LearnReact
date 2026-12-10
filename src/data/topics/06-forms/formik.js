const topic = {
  id: 'formik',
  title: 'Formik',
  section: 'forms',
  sectionTitle: 'Forms',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Formik is a popular form management library for React that handles the repetitive and tedious parts of building forms: managing values, validation, error messages, and submission. It provides a declarative approach that reduces boilerplate while giving you full control over your form behavior. Formik works with both controlled and uncontrolled components and integrates seamlessly with validation libraries like Yup.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Formik Setup with Field and ErrorMessage',
      code: `import { Formik, Form, Field, ErrorMessage } from 'formik';

function SignupForm() {
  return (
    <Formik
      initialValues={{ email: '', password: '', confirmPassword: '' }}
      validate={(values) => {
        const errors = {};
        if (!values.email) {
          errors.email = 'Email is required';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i.test(values.email)) {
          errors.email = 'Invalid email address';
        }
        if (!values.password) {
          errors.password = 'Password is required';
        } else if (values.password.length < 8) {
          errors.password = 'Password must be at least 8 characters';
        }
        if (values.confirmPassword !== values.password) {
          errors.confirmPassword = 'Passwords must match';
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting, resetForm }) => {
        setTimeout(() => {
          console.log('Submitted:', values);
          setSubmitting(false);
          resetForm();
        }, 1000);
      }}
    >
      {({ isSubmitting }) => (
        <Form>
          <div>
            <label htmlFor="email">Email</label>
            <Field type="email" name="email" id="email" />
            <ErrorMessage name="email" component="span" className="error" />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <Field type="password" name="password" id="password" />
            <ErrorMessage name="password" component="span" className="error" />
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <Field type="password" name="confirmPassword" id="confirmPassword" />
            <ErrorMessage name="confirmPassword" component="span" className="error" />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing up...' : 'Sign Up'}
          </button>
        </Form>
      )}
    </Formik>
  );
}`,
      explanation:
        'The Formik component wraps your form and manages all state internally. initialValues sets the starting values for each field. The validate function receives all current values and returns an object of error messages keyed by field name. Field automatically connects to Formik state by its name prop, handling onChange, onBlur, and value. ErrorMessage renders the error for a specific field only when that field has been touched and has an error.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Validation with Yup Schema',
      code: `import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const ProfileSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, 'Too short')
    .max(50, 'Too long')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Too short')
    .max(50, 'Too long')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  age: Yup.number()
    .min(18, 'Must be at least 18')
    .max(120, 'Invalid age')
    .required('Age is required')
    .integer('Age must be a whole number'),
  website: Yup.string()
    .url('Must be a valid URL')
    .nullable(),
  role: Yup.string()
    .oneOf(['developer', 'designer', 'manager'], 'Invalid role')
    .required('Role is required'),
});

function ProfileForm() {
  return (
    <Formik
      initialValues={{
        firstName: '',
        lastName: '',
        email: '',
        age: '',
        website: '',
        role: '',
      }}
      validationSchema={ProfileSchema}
      onSubmit={(values) => {
        console.log('Profile:', values);
      }}
    >
      {({ errors, touched }) => (
        <Form>
          <div>
            <Field name="firstName" placeholder="First Name" />
            {errors.firstName && touched.firstName && (
              <div className="error">{errors.firstName}</div>
            )}
          </div>

          <div>
            <Field name="lastName" placeholder="Last Name" />
            <ErrorMessage name="lastName" component="div" className="error" />
          </div>

          <div>
            <Field name="email" type="email" placeholder="Email" />
            <ErrorMessage name="email" component="div" className="error" />
          </div>

          <div>
            <Field name="age" type="number" placeholder="Age" />
            <ErrorMessage name="age" component="div" className="error" />
          </div>

          <div>
            <Field name="website" placeholder="Website (optional)" />
            <ErrorMessage name="website" component="div" className="error" />
          </div>

          <div>
            <Field as="select" name="role">
              <option value="">Select a role</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="manager">Manager</option>
            </Field>
            <ErrorMessage name="role" component="div" className="error" />
          </div>

          <button type="submit">Save Profile</button>
        </Form>
      )}
    </Formik>
  );
}`,
      explanation:
        'Yup provides a declarative schema-based validation approach. Pass the schema to validationSchema instead of writing a validate function. Yup handles type coercion, chained validations, and produces clear error messages. The Field component can render as different elements using the "as" prop (e.g., as="select" for dropdowns, as="textarea" for text areas). You can access errors and touched from the render props to show errors conditionally.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'FieldArray for Dynamic Lists',
      code: `import { Formik, Form, Field, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const OrderSchema = Yup.object().shape({
  customerName: Yup.string().required('Customer name is required'),
  items: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required('Item name is required'),
        quantity: Yup.number()
          .min(1, 'Minimum 1')
          .required('Quantity is required'),
        price: Yup.number()
          .min(0, 'Price cannot be negative')
          .required('Price is required'),
      })
    )
    .min(1, 'At least one item is required'),
});

function OrderForm() {
  return (
    <Formik
      initialValues={{
        customerName: '',
        items: [{ name: '', quantity: 1, price: 0 }],
      }}
      validationSchema={OrderSchema}
      onSubmit={(values) => {
        const total = values.items.reduce(
          (sum, item) => sum + item.quantity * item.price, 0
        );
        console.log('Order:', { ...values, total });
      }}
    >
      {({ values }) => (
        <Form>
          <div>
            <label>Customer Name</label>
            <Field name="customerName" />
            <ErrorMessage name="customerName" component="span" className="error" />
          </div>

          <FieldArray name="items">
            {({ push, remove }) => (
              <div>
                <h3>Order Items</h3>
                {values.items.map((item, index) => (
                  <div key={index} className="item-row">
                    <Field name={\`items.\${index}.name\`} placeholder="Item name" />
                    <ErrorMessage name={\`items.\${index}.name\`} component="span" />

                    <Field
                      name={\`items.\${index}.quantity\`}
                      type="number"
                      placeholder="Qty"
                    />

                    <Field
                      name={\`items.\${index}.price\`}
                      type="number"
                      step="0.01"
                      placeholder="Price"
                    />

                    {values.items.length > 1 && (
                      <button type="button" onClick={() => remove(index)}>
                        Remove
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => push({ name: '', quantity: 1, price: 0 })}
                >
                  Add Item
                </button>
              </div>
            )}
          </FieldArray>

          <button type="submit">Place Order</button>
        </Form>
      )}
    </Formik>
  );
}`,
      explanation:
        'FieldArray manages arrays of fields, providing push, remove, insert, swap, and move helpers. Each item is accessed with dot notation like items.0.name. Yup validates nested array items with Yup.array().of(). The FieldArray render prop gives you helpers to add or remove items while Formik keeps all state and validation in sync automatically.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useFormik Hook for Full Control',
      code: `import { useFormik } from 'formik';
import * as Yup from 'yup';

function LoginForm() {
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(6, 'Too short').required('Required'),
    }),
    onSubmit: async (values, { setFieldError, setSubmitting }) => {
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          const data = await response.json();
          // Set server-side validation errors on specific fields
          if (data.field === 'email') {
            setFieldError('email', data.message);
          } else {
            setFieldError('password', data.message);
          }
          return;
        }

        console.log('Logged in successfully');
      } catch (err) {
        setFieldError('email', 'Network error. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...formik.getFieldProps('email')}
        />
        {formik.touched.email && formik.errors.email && (
          <div className="error">{formik.errors.email}</div>
        )}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          {...formik.getFieldProps('password')}
        />
        {formik.touched.password && formik.errors.password && (
          <div className="error">{formik.errors.password}</div>
        )}
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="rememberMe"
            checked={formik.values.rememberMe}
            onChange={formik.handleChange}
          />
          Remember me
        </label>
      </div>

      <button type="submit" disabled={formik.isSubmitting}>
        {formik.isSubmitting ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}`,
      explanation:
        'The useFormik hook gives you direct access to all Formik state and helpers without the Formik component wrapper. getFieldProps returns the name, value, onChange, and onBlur props for a field in one spread. setFieldError lets you set server-side validation errors on individual fields after submission. This approach works well when you need more control over the form markup or want to integrate with custom component libraries.',
    },
    {
      type: 'tip',
      body: 'Use the Field component with a custom component prop or children render function to integrate Formik with UI libraries like Material UI or Chakra UI. For example: <Field name="email">{({ field, meta }) => (<TextField {...field} error={meta.touched && Boolean(meta.error)} helperText={meta.touched && meta.error} />)}</Field>',
    },
    {
      type: 'warning',
      body: 'Avoid calling setFieldValue or setFieldTouched inside useEffect without proper dependencies. This can cause infinite re-render loops. If you need to update a field value based on another field, use Formik\'s validate function or a Yup schema with .when() for cross-field validation instead.',
    },
  ],
  quiz: [
    {
      id: 'formik-q1',
      difficulty: 'basic',
      question: 'What does the Formik Field component do automatically?',
      options: [
        'It validates the entire form on every keystroke',
        'It connects to Formik state by its name prop, handling onChange, onBlur, and value',
        'It prevents the form from submitting until all fields are valid',
        'It renders an error message below the input',
      ],
      correctIndex: 1,
      explanation:
        'The Field component uses its name prop to look up the corresponding value, onChange handler, and onBlur handler from Formik context. It automatically wires up these props so you do not have to manually connect each input to Formik state.',
    },
    {
      id: 'formik-q2',
      difficulty: 'intermediate',
      question: 'What is the advantage of using a Yup validationSchema over the validate function in Formik?',
      options: [
        'Yup validation runs faster than a custom validate function',
        'Yup provides a declarative, composable schema with built-in validators for common patterns like email, URL, and number ranges',
        'Yup schemas can only validate one field at a time',
        'The validate function cannot return error messages',
      ],
      correctIndex: 1,
      explanation:
        'Yup provides a rich set of built-in validators (string, number, email, url, min, max, oneOf, etc.) that can be chained declaratively. This reduces boilerplate compared to writing if/else validation logic manually. Yup also supports cross-field validation with .when() and nested object/array schemas.',
    },
    {
      id: 'formik-q3',
      difficulty: 'intermediate',
      question: 'How do you access individual items in a FieldArray for validation errors?',
      options: [
        'Use errors.items to get all errors at once',
        'Use dot notation like errors.items[index].fieldName or the name "items.0.fieldName"',
        'FieldArray does not support individual item validation',
        'You must use a separate Formik instance for each array item',
      ],
      correctIndex: 1,
      explanation:
        'Formik stores nested errors using the same dot-notation paths as field names. For an array field named "items", the error for the first item\'s name field is at errors.items[0].name. In Field and ErrorMessage, you use the string path "items.0.name" to reference nested values.',
    },
    {
      id: 'formik-q4',
      difficulty: 'advanced',
      question: 'What does formik.getFieldProps("email") return?',
      options: [
        'Only the current value of the email field',
        'An object with name, value, onChange, and onBlur that can be spread onto an input element',
        'A ref to attach to the email input element',
        'The validation schema for the email field',
      ],
      correctIndex: 1,
      explanation:
        'getFieldProps is a convenience method from the useFormik hook that returns an object containing name, value, onChange, and onBlur for a given field. Spreading this onto an input element connects it to Formik state without manually wiring each prop. This is the hook equivalent of what the Field component does internally.',
    },
  ],
};

export default topic;
