import { RouterProvider } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { router } from '@/router/routes';
import { useAppTheme } from '@/hooks/useAppTheme';

export default observer(function App() {
  useAppTheme();

  return <RouterProvider router={router} />;
});
