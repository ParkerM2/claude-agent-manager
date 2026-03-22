import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/widgets/sidebar';

export function DashboardLayout(): JSX.Element {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="border-b px-4 py-2 flex items-center justify-between shrink-0">
          <span className="text-sm font-medium">Claude Agent Manager</span>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
