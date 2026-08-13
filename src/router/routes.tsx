import { createBrowserRouter, Navigate } from 'react-router-dom';
import { DefaultLayout } from '@/layouts/DefaultLayout';
import { AboutView } from '@/pages/AboutView';
import { HomeView } from '@/pages/HomeView';
import { CustomerView } from '@/pages/customer/CustomerView';
import { CourierView } from '@/pages/courier/CourierView';
import { DispatcherView } from '@/pages/dispatcher/DispatcherView';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DefaultLayout />,
    children: [
      { index: true, element: <Navigate to="/about" replace /> },
      { path: 'about', element: <AboutView /> },
      { path: 'map', element: <HomeView /> },
      { path: 'customer', element: <CustomerView /> },
      { path: 'courier', element: <CourierView /> },
      { path: 'dispatcher', element: <DispatcherView /> },
    ],
  },
]);
