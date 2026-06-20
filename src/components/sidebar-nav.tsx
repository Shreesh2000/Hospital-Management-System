'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Calendar, UserCheck, Receipt, FileText, Settings, Activity } from 'lucide-react';

export function SidebarNav() {
  const pathname = usePathname();

  if (pathname === '/login' || pathname === '/') {
    return null;
  }

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Patients', href: '/consultation/p-001', icon: Users },
    { name: 'Appointments', href: '/appointments', icon: Calendar },
    { name: 'Staff', href: '/nursing', icon: UserCheck },
    { name: 'Billing', href: '/billing', icon: Receipt },
    { name: 'Reports', href: '/reports', icon: FileText },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside 
      className="fixed left-0 top-0 h-screen w-[260px] flex flex-col z-40 transition-all duration-300 border-r border-white/10 shadow-lg"
      style={{ background: 'var(--sidebar)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
    >
      
      {/* Branding */}
      <div className="px-8 pt-8 pb-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-signal/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-signal" strokeWidth={2.5} />
          </div>
          <span className="text-white font-display font-medium text-[22px] tracking-tight">
            MedFlow
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) || (item.name === 'Patients' && pathname.includes('/consultation')) || (item.name === 'Staff' && pathname.includes('/nursing'));
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-[14px] font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-sidebar-hover text-white shadow-sm' 
                  : 'text-gray-400 hover:text-white hover:bg-sidebar-hover/40'
              }`}
            >
              <item.icon className={`w-[18px] h-[18px] ${isActive ? 'opacity-100' : 'opacity-70'}`} strokeWidth={isActive ? 2.5 : 2} />
              {item.name}
            </Link>
          );
        })}
      </nav>

    </aside>
  );
}
