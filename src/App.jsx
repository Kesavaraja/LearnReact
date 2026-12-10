import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import GlobalStyles from './styles/GlobalStyles';
import { router } from './router';

export default function App() {
  return (
    <ThemeProvider>
      <GlobalStyles />
      <ProgressProvider>
        <RouterProvider router={router} />
      </ProgressProvider>
    </ThemeProvider>
  );
}
