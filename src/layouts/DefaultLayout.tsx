import { Outlet } from 'react-router-dom';
import { AppFooter, AppHeader } from '@/components/layout';
import './defaultLayout.css';

export function DefaultLayout() {
  return (
    <div className="layout">
      <AppHeader />
      <main className="layout__content">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
