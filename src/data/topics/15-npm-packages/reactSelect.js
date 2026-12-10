const topic = {
  id: 'react-select',
  title: 'React Select',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'beginner',
  estimatedMinutes: 30,
  content: [
    {
      type: 'text',
      body: 'React Select is a flexible, feature-rich select input component for React. It replaces the native HTML <select> element with a fully customizable dropdown that supports searching, multi-select, async data loading, custom option rendering, and accessible keyboard navigation. It is one of the most popular React UI packages, with millions of weekly downloads. The library handles all the tricky parts of building a select input — scroll management, keyboard interactions, screen reader support, and positioning.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install react-select`,
      explanation:
        'React Select has no peer dependencies beyond React itself. It ships with built-in styles and all necessary components.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Select',
      code: `import Select from 'react-select';
import { useState } from 'react';

const fruitOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'mango', label: 'Mango' },
  { value: 'orange', label: 'Orange' },
];

function FruitPicker() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ maxWidth: 400 }}>
      <h3>Pick a Fruit</h3>
      <Select
        options={fruitOptions}
        value={selected}
        onChange={setSelected}
        placeholder="Search or select a fruit..."
        isClearable
        isSearchable
      />
      {selected && <p>You chose: {selected.label}</p>}
    </div>
  );
}`,
      explanation:
        'Options must be objects with value and label properties. The onChange callback receives the full option object (not just the value). isClearable adds an X button to clear the selection. isSearchable (on by default) lets users type to filter options.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Multi-Select',
      code: `import Select from 'react-select';
import { useState } from 'react';

const skillOptions = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'node', label: 'Node.js' },
  { value: 'python', label: 'Python' },
  { value: 'graphql', label: 'GraphQL' },
  { value: 'docker', label: 'Docker' },
  { value: 'aws', label: 'AWS' },
];

function SkillSelector() {
  const [skills, setSkills] = useState([]);

  function handleSubmit() {
    const values = skills.map((s) => s.value);
    console.log('Selected skills:', values);
  }

  return (
    <div style={{ maxWidth: 500 }}>
      <h3>Select Your Skills</h3>
      <Select
        isMulti
        options={skillOptions}
        value={skills}
        onChange={setSkills}
        placeholder="Choose your skills..."
        closeMenuOnSelect={false}
        noOptionsMessage={() => 'No more skills available'}
      />
      <p>{skills.length} skill(s) selected</p>
      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}`,
      explanation:
        'Adding the isMulti prop switches to multi-select mode. The value becomes an array of option objects, and each selected option appears as a removable tag. closeMenuOnSelect={false} keeps the dropdown open after each pick so users can quickly select multiple items.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Async Options — Loading from an API',
      code: `import AsyncSelect from 'react-select/async';
import { useState } from 'react';

// Simulates an API call to search users
async function searchUsers(inputValue) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/users?q=\${inputValue}\`
  );
  const users = await response.json();

  return users
    .filter((u) =>
      u.name.toLowerCase().includes(inputValue.toLowerCase())
    )
    .map((u) => ({
      value: u.id,
      label: u.name,
      email: u.email, // extra data for custom rendering
    }));
}

function UserSearch() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div style={{ maxWidth: 400 }}>
      <h3>Search Users</h3>
      <AsyncSelect
        cacheOptions
        defaultOptions
        loadOptions={searchUsers}
        value={selectedUser}
        onChange={setSelectedUser}
        placeholder="Type a name to search..."
        loadingMessage={() => 'Searching...'}
      />
      {selectedUser && <p>Selected: {selectedUser.label}</p>}
    </div>
  );
}`,
      explanation:
        'AsyncSelect loads options dynamically as the user types. loadOptions receives the input string and must return a promise of options. cacheOptions caches results for repeated searches. defaultOptions={true} triggers an initial load so the dropdown is not empty before typing.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Custom Option and SingleValue Components',
      code: `import Select, { components } from 'react-select';
import { useState } from 'react';

const countryOptions = [
  { value: 'us', label: 'United States', flag: '🇺🇸', population: '331M' },
  { value: 'uk', label: 'United Kingdom', flag: '🇬🇧', population: '67M' },
  { value: 'jp', label: 'Japan', flag: '🇯🇵', population: '125M' },
  { value: 'de', label: 'Germany', flag: '🇩🇪', population: '83M' },
  { value: 'br', label: 'Brazil', flag: '🇧🇷', population: '213M' },
];

// Custom option — shown in the dropdown list
function CustomOption(props) {
  const { data } = props;
  return (
    <components.Option {...props}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 24 }}>{data.flag}</span>
        <div>
          <div style={{ fontWeight: 600 }}>{data.label}</div>
          <div style={{ fontSize: 12, color: '#666' }}>
            Population: {data.population}
          </div>
        </div>
      </div>
    </components.Option>
  );
}

// Custom single value — shown when an option is selected
function CustomSingleValue(props) {
  const { data } = props;
  return (
    <components.SingleValue {...props}>
      <span>{data.flag} {data.label}</span>
    </components.SingleValue>
  );
}

function CountryPicker() {
  const [country, setCountry] = useState(null);

  return (
    <Select
      options={countryOptions}
      value={country}
      onChange={setCountry}
      components={{
        Option: CustomOption,
        SingleValue: CustomSingleValue,
      }}
      placeholder="Select a country..."
    />
  );
}`,
      explanation:
        'React Select uses a component injection system. You pass custom components through the components prop. Extend the default component (components.Option) to keep built-in behavior like focus highlighting and keyboard navigation. You can customize Option (dropdown item), SingleValue (selected display), MultiValue (tags), Menu, Placeholder, and many more.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Styling with the styles Prop',
      code: `import Select from 'react-select';

const customStyles = {
  control: (base, state) => ({
    ...base,
    borderColor: state.isFocused ? '#6366f1' : '#d1d5db',
    boxShadow: state.isFocused ? '0 0 0 2px rgba(99,102,241,0.2)' : 'none',
    borderRadius: 8,
    padding: '2px 4px',
    '&:hover': {
      borderColor: '#6366f1',
    },
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? '#6366f1'
      : state.isFocused
      ? '#eef2ff'
      : 'white',
    color: state.isSelected ? 'white' : '#1f2937',
    cursor: 'pointer',
  }),
  placeholder: (base) => ({
    ...base,
    color: '#9ca3af',
  }),
  singleValue: (base) => ({
    ...base,
    color: '#1f2937',
    fontWeight: 500,
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: '#eef2ff',
    borderRadius: 6,
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: '#4338ca',
    fontWeight: 500,
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: '#4338ca',
    '&:hover': {
      backgroundColor: '#c7d2fe',
      color: '#312e81',
    },
  }),
};

function StyledSelect() {
  return (
    <Select
      options={[
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'angular', label: 'Angular' },
      ]}
      styles={customStyles}
      placeholder="Pick a framework..."
    />
  );
}`,
      explanation:
        'The styles prop uses style functions that receive the default styles (base) and component state (isFocused, isSelected, etc.). Spread ...base first, then override what you need. Each key targets a specific part: control (the input container), option (dropdown items), menu (the dropdown itself), multiValue (selected tags), etc. This approach gives you full CSS-in-JS control without fighting CSS specificity.',
    },
    {
      type: 'tip',
      body: 'React Select options can carry extra data beyond value and label. Add any properties you need (icon, description, color) and access them in custom components through the data prop. This is great for rich dropdown UIs without extra API calls.',
    },
    {
      type: 'warning',
      body: 'React Select renders a complex DOM structure with many wrapper divs. If you have hundreds of options, the dropdown can be slow. Use the menuPortalTarget prop to render the menu in a portal (avoids overflow: hidden clipping), and consider react-window for virtualizing very large option lists.',
    },
  ],
  quiz: [
    {
      id: 'react-select-q1',
      difficulty: 'basic',
      question: 'What shape must each option object have for React Select?',
      options: [
        '{ id, name }',
        '{ value, label }',
        '{ key, text }',
        '{ option, display }',
      ],
      correctIndex: 1,
      explanation:
        'React Select expects options to be objects with value (the data value) and label (what the user sees). You can add additional properties for custom rendering, but value and label are required.',
    },
    {
      id: 'react-select-q2',
      difficulty: 'intermediate',
      question: 'How do you load options dynamically from an API as the user types?',
      options: [
        'Use the regular Select with a useEffect that updates options',
        'Import AsyncSelect from "react-select/async" and pass a loadOptions function',
        'Set the async={true} prop on the regular Select component',
        'Use the fetch prop to specify the API endpoint',
      ],
      correctIndex: 1,
      explanation:
        'AsyncSelect is a separate import from "react-select/async". It accepts a loadOptions function that receives the input string and returns a promise of options. It handles debouncing, loading states, and caching automatically.',
    },
    {
      id: 'react-select-q3',
      difficulty: 'intermediate',
      question: 'How do you customize the appearance of dropdown items in React Select?',
      options: [
        'Use CSS classes on the option objects',
        'Pass a custom Option component through the components prop',
        'Override the renderOption callback prop',
        'Use the template prop with an HTML string',
      ],
      correctIndex: 1,
      explanation:
        'React Select uses component injection via the components prop. You pass a custom Option component that receives the option data and can render any JSX. Extending the default components.Option preserves built-in behaviors like keyboard navigation and focus highlighting.',
    },
  ],
};

export default topic;
