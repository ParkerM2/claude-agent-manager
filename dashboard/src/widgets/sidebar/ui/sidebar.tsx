import { NavLink } from 'react-router-dom';
import { useSidebarStore } from '../model/sidebar.store';
import { ROUTES } from '@/shared/config';
import { cn } from '@/shared/lib';

const NAV_ITEMS = [
  { label: 'Overview', to: ROUTES.OVERVIEW },
  { label: 'Files', to: ROUTES.FILES },
] as const;

export function Sidebar(): JSX.Element {
  const { collapsed, toggle } = useSidebarStore();

  return (
    <aside
      className={cn(
        'flex flex-col border-r bg-background transition-all duration-200',
        collapsed ? 'w-12' : 'w-56',
      )}
    >
      <div className="flex items-center justify-between px-3 py-3 border-b">
        {!collapsed && <span className="font-semibold text-sm">Agent Manager</span>}
        <button
          onClick={toggle}
          className="p-1 rounded hover:bg-accent text-xs"
          aria-label="Toggle sidebar"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="flex-1 py-2">
        {NAV_ITEMS.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === ROUTES.OVERVIEW}
            className={({ isActive }) =>
              cn(
                'flex items-center px-3 py-2 text-sm rounded mx-1 transition-colors',
                isActive
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
              )
            }
          >
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
