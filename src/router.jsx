import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import TopicPage from './components/TopicPage/TopicPage';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: ':sectionSlug/:topicSlug', element: <TopicPage /> },
    ],
    errorElement: <NotFound />,
  },
], {
  basename: import.meta.env.BASE_URL,
});
