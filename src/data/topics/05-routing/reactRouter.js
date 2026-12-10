const topic = {
  id: 'react-router',
  title: 'React Router v6',
  section: 'routing',
  sectionTitle: 'Routing',
  difficulty: 'intermediate',
  estimatedMinutes: 35,
  content: [
    {
      type: 'text',
      body: 'React Router v6 is the standard routing library for React single-page applications. It enables client-side navigation without full page reloads by mapping URL paths to components. Key concepts include Routes and Route for defining path-to-component mappings, Link and NavLink for navigation, nested routes for layout composition, and hooks like useNavigate, useParams, and useSearchParams for programmatic routing and URL data access.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Basic Route Setup',
      code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
      </nav>

      {/* Route definitions */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>;
}`,
      explanation:
        'BrowserRouter provides the routing context. Routes acts as a switch — it renders the first Route whose path matches the current URL. The path="*" route is a catch-all for unmatched URLs. Link navigates without a full page reload.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Dynamic Routes with useParams',
      code: `import { Routes, Route, useParams, Link } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/users" element={<UserList />} />
      <Route path="/users/:userId" element={<UserProfile />} />
      <Route path="/posts/:postId/comments/:commentId" element={<Comment />} />
    </Routes>
  );
}

function UserList() {
  const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ];

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <Link to={\`/users/\${user.id}\`}>{user.name}</Link>
        </li>
      ))}
    </ul>
  );
}

function UserProfile() {
  const { userId } = useParams(); // Extract dynamic segment
  return <h1>User Profile: {userId}</h1>;
}

function Comment() {
  const { postId, commentId } = useParams();
  return (
    <p>
      Post {postId}, Comment {commentId}
    </p>
  );
}`,
      explanation:
        'Dynamic segments are defined with :paramName in the route path. useParams() returns an object with all dynamic segment values as strings. Multiple dynamic segments are supported in a single path.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useNavigate for Programmatic Navigation',
      code: `import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await loginUser(/* ... */);

    if (success) {
      // Navigate to dashboard, replacing the login page in history
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button type="submit">Login</button>
    </form>
  );
}

function BackButton() {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(-1)}>
      Go Back
    </button>
  );
}

// Passing state through navigation
function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(\`/products/\${product.id}\`, {
      state: { from: 'catalog', product },
    });
  };

  return <div onClick={handleClick}>{product.name}</div>;
}

// Reading navigation state
import { useLocation } from 'react-router-dom';

function ProductDetail() {
  const location = useLocation();
  const { from, product } = location.state || {};
  // ...
}`,
      explanation:
        'useNavigate returns a function for programmatic navigation. Pass a path string to navigate forward, a number (-1, -2) to go back in history, or { replace: true } to replace the current entry. You can also pass state that the target route can read via useLocation.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useSearchParams for Query Strings',
      code: `import { useSearchParams } from 'react-router-dom';

function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read query params: /products?category=shoes&sort=price
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'name';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const handleCategoryChange = (newCategory) => {
    setSearchParams((prev) => {
      prev.set('category', newCategory);
      prev.set('page', '1'); // Reset page on filter change
      return prev;
    });
  };

  const handleSort = (newSort) => {
    setSearchParams((prev) => {
      prev.set('sort', newSort);
      return prev;
    });
  };

  return (
    <div>
      <div className="filters">
        <select value={category} onChange={(e) => handleCategoryChange(e.target.value)}>
          <option value="all">All</option>
          <option value="shoes">Shoes</option>
          <option value="shirts">Shirts</option>
        </select>

        <select value={sort} onChange={(e) => handleSort(e.target.value)}>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>

      <p>Category: {category}, Sort: {sort}, Page: {page}</p>
    </div>
  );
}`,
      explanation:
        'useSearchParams works like useState but for URL query parameters. It returns the current URLSearchParams object and a setter. Changes update the URL and trigger a re-render. This keeps filter/sort/pagination state in the URL for shareability and back-button support.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Nested Routes and Layouts',
      code: `import { Routes, Route, Outlet, NavLink } from 'react-router-dom';

// Layout component with shared navigation
function DashboardLayout() {
  return (
    <div className="dashboard">
      <aside>
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Overview
        </NavLink>
        <NavLink
          to="/dashboard/analytics"
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Analytics
        </NavLink>
        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) => (isActive ? 'active' : '')}
        >
          Settings
        </NavLink>
      </aside>

      <main>
        {/* Child routes render here */}
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Nested routes under a layout */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}`,
      explanation:
        'Nested routes define child routes inside a parent Route. The parent renders an Outlet component where child routes appear. The index route matches the parent path exactly. NavLink provides an isActive flag for styling active navigation links.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Protected Routes',
      code: `import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

// Protected route wrapper
function ProtectedRoute() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="spinner">Loading...</div>;
  }

  if (!user) {
    // Redirect to login, preserving the intended destination
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

// Role-based protection
function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== 'admin') {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

// Usage in route config
function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* All child routes require authentication */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin-only routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/users" element={<UserManagement />} />
        </Route>
      </Route>
    </Routes>
  );
}`,
      explanation:
        'Layout routes without a path act as wrappers. ProtectedRoute checks authentication and either renders Outlet (allowing child routes) or redirects to login. Nesting AdminRoute inside ProtectedRoute creates layered protection.',
    },
    {
      type: 'tip',
      body: 'React Router v6.4+ introduced data APIs: createBrowserRouter, loader functions, and the action pattern for data mutations. Loaders pre-fetch data before a route renders, eliminating loading spinners. Actions handle form submissions declaratively. These features bring Remix-style conventions to client-side React Router.',
    },
  ],
  quiz: [
    {
      id: 'router-q1',
      difficulty: 'basic',
      question: 'What component in React Router v6 defines the mapping between a URL path and a component?',
      options: [
        '<Switch>',
        '<Route>',
        '<Router>',
        '<Link>',
      ],
      correctIndex: 1,
      explanation:
        'The <Route> component defines a path-to-component mapping. It takes a path prop and an element prop. <Routes> (replacing v5\'s <Switch>) wraps multiple Route components and renders the first match.',
    },
    {
      id: 'router-q2',
      difficulty: 'intermediate',
      question: 'What is the purpose of the <Outlet /> component in React Router v6?',
      options: [
        'It creates an exit point for the application',
        'It renders the matched child route within a parent layout route',
        'It displays a loading indicator during route transitions',
        'It handles 404 errors for unmatched routes',
      ],
      correctIndex: 1,
      explanation:
        'Outlet is a placeholder component used in parent/layout routes. When a nested child route matches, its element is rendered in place of the Outlet. This enables persistent layout components (sidebars, headers) that wrap changing content.',
    },
    {
      id: 'router-q3',
      difficulty: 'intermediate',
      question: 'How do you implement a protected route pattern in React Router v6?',
      options: [
        'Add an auth prop to the Route component',
        'Use a layout route without a path that checks auth and renders Outlet or Navigate',
        'Set the protected attribute on the Route element',
        'Use the built-in ProtectedRoute component from react-router-dom',
      ],
      correctIndex: 1,
      explanation:
        'Create a layout route component (no path prop on Route) that checks authentication. If authenticated, render <Outlet /> to show child routes. If not, render <Navigate to="/login" /> to redirect. Nest protected routes as children of this wrapper.',
    },
    {
      id: 'router-q4',
      difficulty: 'advanced',
      question:
        'What advantage does useSearchParams provide over manually parsing window.location.search?',
      options: [
        'It is faster because it uses native browser APIs',
        'It integrates with React\'s rendering cycle — changes trigger re-renders and update the URL reactively',
        'It supports encrypted query parameters',
        'It automatically validates query parameter types',
      ],
      correctIndex: 1,
      explanation:
        'useSearchParams returns a reactive state-like interface for URL query parameters. Setting search params updates the URL and triggers a re-render, keeping the component in sync with the URL. Manual parsing with window.location.search does not trigger React re-renders.',
    },
  ],
};

export default topic;
