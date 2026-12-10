const topic = {
  id: 'react-table',
  title: 'TanStack Table (React Table)',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'intermediate',
  estimatedMinutes: 40,
  content: [
    {
      type: 'text',
      body: 'TanStack Table (formerly React Table) v8 is a headless UI library for building powerful tables and data grids. "Headless" means it provides the logic (sorting, filtering, pagination, column resizing) but zero markup or styles — you bring your own HTML and CSS. This gives you total control over the look and feel while getting battle-tested data management for free. It works with any UI framework, but the React adapter (@tanstack/react-table) is the most popular.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install @tanstack/react-table`,
      explanation:
        'The v8 package is @tanstack/react-table (not "react-table" which is v7). It has zero dependencies and ships with TypeScript types.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Table — useReactTable and flexRender',
      code: `import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';

// Sample data
const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'Eve Davis', email: 'eve@example.com', role: 'Admin', status: 'Active' },
];

// Define columns using columnHelper (type-safe)
const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor('name', {
    header: 'Name',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: (info) => <a href={\`mailto:\${info.getValue()}\`}>{info.getValue()}</a>,
  }),
  columnHelper.accessor('role', {
    header: 'Role',
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => (
      <span style={{
        padding: '2px 8px',
        borderRadius: 12,
        fontSize: 12,
        fontWeight: 600,
        background: info.getValue() === 'Active' ? '#dcfce7' : '#fee2e2',
        color: info.getValue() === 'Active' ? '#166534' : '#991b1b',
      }}>
        {info.getValue()}
      </span>
    ),
  }),
];

function BasicTable() {
  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id} style={{ padding: 12, textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} style={{ padding: 12 }}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}`,
      explanation:
        'createColumnHelper provides a type-safe way to define columns. Each column uses accessor to point to a data property, header for the column title, and cell for custom rendering. useReactTable is the core hook — it takes data, columns, and row model functions. flexRender renders the header or cell content, handling both strings and React components. You write all the HTML yourself, which means you have full styling control.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Sorting',
      code: `import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('role', { header: 'Role' }),
  columnHelper.accessor('joinedAt', {
    header: 'Joined',
    cell: (info) => new Date(info.getValue()).toLocaleDateString(),
  }),
];

function SortableTable({ data }) {
  const [sorting, setSorting] = useState([]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                onClick={header.column.getToggleSortingHandler()}
                style={{
                  padding: 12,
                  textAlign: 'left',
                  borderBottom: '2px solid #e5e7eb',
                  cursor: header.column.getCanSort() ? 'pointer' : 'default',
                  userSelect: 'none',
                }}
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
                {' '}
                {{ asc: ' ^', desc: ' v' }[header.column.getIsSorted()] ?? ''}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} style={{ padding: 12 }}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}`,
      explanation:
        'Sorting requires three things: getSortedRowModel() in the table config, a sorting state (array of { id, desc } objects), and click handlers on headers. getToggleSortingHandler() returns a click handler that cycles through ascending, descending, and unsorted states. getIsSorted() returns "asc", "desc", or false so you can show sort indicators. Multi-column sorting works automatically when holding Shift and clicking.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Filtering — Global and Column Filters',
      code: `import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('role', { header: 'Role' }),
  columnHelper.accessor('status', { header: 'Status' }),
];

function FilterableTable({ data }) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, columnFilters },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div>
      {/* Global search */}
      <input
        value={globalFilter ?? ''}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Search all columns..."
        style={{
          padding: '8px 12px',
          marginBottom: 16,
          border: '1px solid #d1d5db',
          borderRadius: 8,
          width: 300,
        }}
      />

      {/* Per-column filter example */}
      <select
        value={
          columnFilters.find((f) => f.id === 'role')?.value ?? ''
        }
        onChange={(e) => {
          setColumnFilters((prev) => {
            const next = prev.filter((f) => f.id !== 'role');
            if (e.target.value) {
              next.push({ id: 'role', value: e.target.value });
            }
            return next;
          });
        }}
        style={{ marginBottom: 16, marginLeft: 12, padding: '8px 12px', borderRadius: 8 }}
      >
        <option value="">All Roles</option>
        <option value="Admin">Admin</option>
        <option value="Editor">Editor</option>
        <option value="Viewer">Viewer</option>
      </select>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} style={{ padding: 12, textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} style={{ padding: 12 }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ color: '#6b7280', marginTop: 8 }}>
        Showing {table.getRowModel().rows.length} of {data.length} rows
      </p>
    </div>
  );
}`,
      explanation:
        'Global filtering searches all columns at once. Column filters target specific columns. Both are controlled state — you manage the filter values and pass them to the table. getFilteredRowModel() handles the actual filtering logic. Column filters are an array of { id, value } objects where id matches the column accessor. You can combine global and column filters simultaneously.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Pagination',
      code: `import { useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor('name', { header: 'Name' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('role', { header: 'Role' }),
];

function PaginatedTable({ data }) {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const table = useReactTable({
    data,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th key={h.id} style={{ padding: 12, textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} style={{ padding: 12 }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
        <button onClick={() => table.firstPage()} disabled={!table.getCanPreviousPage()}>
          {'<<'}
        </button>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          {'<'}
        </button>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          {'>'}
        </button>
        <button onClick={() => table.lastPage()} disabled={!table.getCanNextPage()}>
          {'>>'}
        </button>
        <select
          value={pagination.pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          style={{ marginLeft: 8, padding: '4px 8px', borderRadius: 6 }}
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size}>Show {size}</option>
          ))}
        </select>
      </div>
    </div>
  );
}`,
      explanation:
        'Pagination requires getPaginationRowModel() and pagination state ({ pageIndex, pageSize }). The table provides helper methods: nextPage(), previousPage(), firstPage(), lastPage(), setPageSize(), getCanNextPage(), getCanPreviousPage(), and getPageCount(). The table automatically slices the data to show only the current page rows. You build the pagination controls with your own UI — buttons, selects, or any custom design.',
    },
    {
      type: 'tip',
      body: 'TanStack Table is headless — it has no opinions about styling. You can use it with Tailwind, CSS Modules, styled-components, or plain inline styles. This means your tables match the rest of your app perfectly, unlike opinionated data grid libraries.',
    },
    {
      type: 'warning',
      body: 'Keep your column definitions stable between renders. Define them outside the component or wrap them in useMemo. Recreating the columns array on every render causes unnecessary re-renders and can reset sorting/filtering state.',
    },
  ],
  quiz: [
    {
      id: 'table-q1',
      difficulty: 'basic',
      question: 'What does "headless" mean in the context of TanStack Table?',
      options: [
        'It runs on the server without a browser',
        'It provides data logic (sorting, filtering, pagination) but no UI markup or styles',
        'It only works in the terminal/CLI',
        'It does not support headers in tables',
      ],
      correctIndex: 1,
      explanation:
        'Headless means TanStack Table handles the logic (sorting algorithms, filter matching, page calculation) but you write all the HTML and CSS yourself. This gives total design freedom while benefiting from robust, tested data management.',
    },
    {
      id: 'table-q2',
      difficulty: 'intermediate',
      question: 'What is the purpose of flexRender in TanStack Table?',
      options: [
        'It creates flexible CSS grid layouts for the table',
        'It renders column header or cell content, handling both string and React component definitions',
        'It applies flexbox styles to table cells',
        'It optimizes rendering performance for large datasets',
      ],
      correctIndex: 1,
      explanation:
        'flexRender is a utility that takes a column definition (which can be a string, function, or React component) and its context, and renders it correctly. It bridges the gap between your column config and the actual React elements in the table.',
    },
    {
      id: 'table-q3',
      difficulty: 'intermediate',
      question: 'How do you enable sorting on a TanStack Table?',
      options: [
        'Add sortable={true} to each column definition',
        'Import and add getSortedRowModel(), manage sorting state, and add click handlers to headers',
        'Wrap the table in a SortableProvider component',
        'Call table.enableSorting() after creating the table instance',
      ],
      correctIndex: 1,
      explanation:
        'Sorting requires three pieces: getSortedRowModel() in the table config to process the sort, a sorting state (with onSortingChange), and click handlers on headers via getToggleSortingHandler(). This controlled-state pattern is consistent across all TanStack Table features.',
    },
    {
      id: 'table-q4',
      difficulty: 'advanced',
      question: 'Why should column definitions be kept stable (defined outside the component or memoized)?',
      options: [
        'TanStack Table throws an error if columns change',
        'It reduces bundle size by enabling tree-shaking',
        'Recreating columns on every render causes unnecessary re-renders and can reset table state like sorting',
        'Stable columns enable server-side rendering',
      ],
      correctIndex: 2,
      explanation:
        'If the columns array is recreated on every render (new reference), TanStack Table detects it as a "change" and may re-process the table, causing unnecessary renders and potentially resetting internal state. Defining columns outside the component or wrapping in useMemo keeps the reference stable.',
    },
  ],
};

export default topic;
