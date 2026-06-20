'use client';

import { usePathname } from 'next/navigation';
import { SidebarNav } from './sidebar-nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthScreen = pathname === '/login' || pathname === '/';

  if (isAuthScreen) {
    return <main>{children}</main>;
  }

  return (
    <div className="min-h-screen flex">
      <SidebarNav />
      <main className="flex-1 ml-64 min-h-screen">
        {/* We can add a top navbar here later if needed */}
        {children}
      </main>
    </div>
  );
}
