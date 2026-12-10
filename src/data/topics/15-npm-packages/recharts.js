const topic = {
  id: 'recharts',
  title: 'Recharts',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'Recharts is a composable charting library built on React components and D3. Instead of configuring charts through a massive options object (like Chart.js), you build charts by composing React components: <LineChart>, <XAxis>, <Tooltip>, <Line>, etc. This React-first approach makes charts feel like a natural part of your component tree. Recharts supports line, bar, area, pie, radar, scatter, and many other chart types, all with built-in animations and responsive sizing.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install recharts`,
      explanation:
        'Recharts depends on D3 modules internally but you never interact with D3 directly. Everything is exposed as React components.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'ResponsiveContainer — Making Charts Fill Their Parent',
      code: `import { ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { month: 'Jan', value: 400 },
  { month: 'Feb', value: 600 },
  { month: 'Mar', value: 550 },
];

// Without ResponsiveContainer, you must set width and height manually
// With ResponsiveContainer, the chart fills its parent element

function MyChart() {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="value" stroke="#6366f1" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}`,
      explanation:
        'ResponsiveContainer watches its parent element for size changes and automatically resizes the chart. The parent must have explicit dimensions (width and height). Without ResponsiveContainer, charts require fixed pixel dimensions. Always use it for production dashboards that need to work on different screen sizes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'LineChart — Complete Example with Axes, Tooltip, and Legend',
      code: `import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';

const salesData = [
  { month: 'Jan', revenue: 4000, expenses: 2400, profit: 1600 },
  { month: 'Feb', revenue: 3000, expenses: 1398, profit: 1602 },
  { month: 'Mar', revenue: 5000, expenses: 3800, profit: 1200 },
  { month: 'Apr', revenue: 4780, expenses: 3908, profit: 872 },
  { month: 'May', revenue: 5890, expenses: 4800, profit: 1090 },
  { month: 'Jun', revenue: 6390, expenses: 3800, profit: 2590 },
];

function SalesChart() {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <LineChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" tick={{ fill: '#6b7280' }} />
          <YAxis tick={{ fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: 8,
              color: 'white',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}`,
      explanation:
        'Each piece of the chart is a composable component. CartesianGrid draws the background grid. XAxis and YAxis render axes with tick labels. Tooltip shows data on hover. Legend shows a color-coded key. Each Line represents a data series, with dataKey pointing to the property in your data array. The type prop controls curve interpolation (monotone for smooth curves, linear for straight lines).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'BarChart — Grouped and Stacked Bars',
      code: `import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';

const teamData = [
  { quarter: 'Q1', frontend: 45, backend: 38, design: 22 },
  { quarter: 'Q2', frontend: 52, backend: 42, design: 28 },
  { quarter: 'Q3', frontend: 61, backend: 55, design: 35 },
  { quarter: 'Q4', frontend: 70, backend: 60, design: 40 },
];

// Grouped bar chart (default)
function GroupedBarChart() {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <BarChart data={teamData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="quarter" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="frontend" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="backend" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="design" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Stacked bar chart — add stackId to group bars
function StackedBarChart() {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <BarChart data={teamData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="quarter" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="frontend" stackId="team" fill="#6366f1" />
          <Bar dataKey="backend" stackId="team" fill="#10b981" />
          <Bar dataKey="design" stackId="team" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}`,
      explanation:
        'BarChart works just like LineChart — pass data, add axes, tooltip, and one Bar per data series. Bars with the same stackId stack on top of each other instead of sitting side by side. The radius prop rounds the top corners for a modern look. Each Bar component accepts fill for color and custom bar shapes.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'PieChart with Custom Colors',
      code: `import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
} from 'recharts';

const browserData = [
  { name: 'Chrome', value: 63.5 },
  { name: 'Safari', value: 19.8 },
  { name: 'Firefox', value: 4.2 },
  { name: 'Edge', value: 4.1 },
  { name: 'Other', value: 8.4 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#94a3b8'];

function BrowserShareChart() {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={browserData}
            cx="50%"
            cy="50%"
            outerRadius={130}
            innerRadius={60}
            paddingAngle={3}
            dataKey="value"
            label={({ name, percent }) =>
              \`\${name} \${(percent * 100).toFixed(0)}%\`
            }
          >
            {browserData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip formatter={(value) => \`\${value}%\`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}`,
      explanation:
        'PieChart uses Pie for the actual chart and Cell components inside it to set individual slice colors. Setting innerRadius creates a donut chart. The label prop accepts a function for custom label rendering. paddingAngle adds gaps between slices. cx and cy position the chart center (use percentages for responsive behavior).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Custom Tooltip and Real Data Example',
      code: `import { useState, useEffect } from 'react';
import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';

// Custom tooltip component
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div style={{
      background: '#1f2937',
      padding: '12px 16px',
      borderRadius: 8,
      border: 'none',
      color: 'white',
      fontSize: 14,
    }}>
      <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color, margin: '2px 0' }}>
          {entry.name}: {entry.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// Dashboard component with real-looking data
function GitHubStarsChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Simulate fetching weekly star counts
    const weeks = Array.from({ length: 12 }, (_, i) => {
      const date = new Date(2025, 0, 1 + i * 7);
      return {
        week: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        stars: Math.floor(800 + Math.random() * 400 + i * 50),
        forks: Math.floor(200 + Math.random() * 100 + i * 15),
      };
    });
    setData(weeks);
  }, []);

  if (!data.length) return <p>Loading chart...</p>;

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3>GitHub Repository Activity</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="week" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="stars"
            name="Stars"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="forks"
            name="Forks"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}`,
      explanation:
        'Custom tooltips are React components that receive active (is tooltip visible), payload (data for each line at that point), and label (the x-axis value). This gives you complete control over tooltip appearance. The real data example shows a typical pattern: fetch data in useEffect, store in state, and render conditionally. Setting dot={false} hides the circle markers for a cleaner line.',
    },
    {
      type: 'tip',
      body: 'Recharts data is just an array of plain objects. Transform your API response into the right shape before passing it as the data prop. Each object becomes a point on the x-axis, and the dataKey props tell Recharts which properties to plot.',
    },
    {
      type: 'warning',
      body: 'The parent container of ResponsiveContainer must have explicit width and height. If the parent has no height, the chart will collapse to zero height. A common pattern is wrapping in a div with style={{ width: "100%", height: 300 }}.',
    },
  ],
  quiz: [
    {
      id: 'recharts-q1',
      difficulty: 'basic',
      question: 'What is ResponsiveContainer used for in Recharts?',
      options: [
        'It makes the chart data responsive to API changes',
        'It automatically resizes the chart to fill its parent element',
        'It adds touch support for mobile devices',
        'It enables animation on the chart',
      ],
      correctIndex: 1,
      explanation:
        'ResponsiveContainer watches its parent for size changes and resizes the chart accordingly. Without it, you must specify fixed pixel dimensions. The parent must have explicit width and height for it to work.',
    },
    {
      id: 'recharts-q2',
      difficulty: 'intermediate',
      question: 'How do you set individual colors for each slice in a PieChart?',
      options: [
        'Use the colors prop on the PieChart component',
        'Pass a fill array to the Pie component',
        'Map over the data and render Cell components inside Pie, each with its own fill prop',
        'Use CSS classes on each data point',
      ],
      correctIndex: 2,
      explanation:
        'Recharts uses Cell components inside Pie to set individual slice colors. You map over your data array and render a Cell for each entry with a unique fill color. This composable pattern is consistent with how Recharts builds everything from React components.',
    },
    {
      id: 'recharts-q3',
      difficulty: 'intermediate',
      question: 'How do you create a stacked bar chart in Recharts?',
      options: [
        'Set the stacked={true} prop on BarChart',
        'Give each Bar the same stackId prop',
        'Use the StackedBarChart component instead of BarChart',
        'Wrap the bars in a Stack component',
      ],
      correctIndex: 1,
      explanation:
        'Bars with the same stackId value stack on top of each other. Bars without stackId (or with different stackId values) appear side by side. This is a simple but powerful mechanism for switching between grouped and stacked layouts.',
    },
    {
      id: 'recharts-q4',
      difficulty: 'advanced',
      question: 'What props does a custom Tooltip component receive?',
      options: [
        'data, index, and color',
        'active, payload, and label',
        'x, y, width, and height',
        'series, point, and event',
      ],
      correctIndex: 1,
      explanation:
        'Custom tooltip components receive active (boolean — is the tooltip visible), payload (array of data entries at the hovered point), and label (the x-axis value). You check active and payload before rendering to avoid errors when the tooltip is hidden.',
    },
  ],
};

export default topic;
