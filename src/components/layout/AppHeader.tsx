import { NavLink } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useAppTheme } from '@/hooks/useAppTheme';
import { settingsStore } from '@/stores/settings';
import { Button, Popover, Switch } from '@/components/ui';
import './appHeader.css';

const navItems = [
  { label: 'Обо мне', to: '/about' },
  { label: 'Карта', to: '/map' },
  { label: 'Покупатель', to: '/customer' },
  { label: 'Курьер', to: '/courier' },
  { label: 'Диспетчер', to: '/dispatcher' },
];

export const AppHeader = observer(function AppHeader() {
  const { dark } = useAppTheme();

  return (
    <header className="app-header">
      <div className="container app-header__inner">
        <NavLink to="/about" className="app-header__title">
          GeoPlaces
        </NavLink>
        <nav className="app-header__nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `app-header__link${isActive ? ' app-header__link--active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Popover
          trigger={
            <Button quaternary circle size="small" ariaLabel="Личные настройки">
              ⚙️
            </Button>
          }
          content={
            <div className="settings">
              <h4 className="settings__title">Настройки</h4>
              <div className="settings__row">
                <div className="settings__meta">
                  <span className="settings__label">Тёмная тема</span>
                  <span className="settings__hint">По умолчанию — как в системе</span>
                </div>
                <Switch
                  checked={dark}
                  onChange={(checked) => settingsStore.setThemePreference(checked ? 'dark' : 'light')}
                  checkedIcon={<span className="settings__icon">🌙</span>}
                  uncheckedIcon={<span className="settings__icon">☀️</span>}
                />
              </div>
            </div>
          }
        />
      </div>
    </header>
  );
});
