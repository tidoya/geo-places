import { useState } from 'react';
import { Button } from '@/components/ui';
import { PlacesMap, PlacesSidebar } from '@/components/places';
import { useSidebarWidth } from '@/hooks/useSidebarWidth';
import './homeView.css';

export function HomeView() {
  const [collapsed, setCollapsed] = useState(false);
  const { width, setWidth, save } = useSidebarWidth();

  return (
    <div className="home">
      {!collapsed ? (
        <PlacesSidebar width={width} onWidthChange={setWidth} onToggle={() => setCollapsed(true)} onResizeEnd={save} />
      ) : (
        <Button size="small" className="home__expand" onClick={() => setCollapsed(false)}>
          Show places
        </Button>
      )}
      <div className="home__map">
        <PlacesMap />
      </div>
    </div>
  );
}
