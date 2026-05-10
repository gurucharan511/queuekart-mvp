'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Home,
  ClipboardList,
  Layers,
  BarChart3,
  Settings,
  User as UserIcon,
  Bell,
  Users
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) {
    // In a real app, you'd handle this with middleware or a protected route component
    return null;
  }

  const managerTabs = [
    { name: 'Home', icon: Home, href: '/dashboard' },
    { name: 'Customers', icon: UserIcon, href: '/dashboard/customers' },
    { name: 'Team', icon: Users, href: '/dashboard/employees' },
    { name: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
    { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
  ];

  const employeeTabs = [
    { name: 'Queue', icon: Home, href: '/dashboard' },
    { name: 'Completed', icon: ClipboardList, href: '/dashboard/completed' },
    { name: 'Profile', icon: UserIcon, href: '/dashboard/profile' },
  ];

  const tabs = user.role === 'manager' ? managerTabs : employeeTabs;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 glass-card border-none rounded-none px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
            <ClipboardList className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">QueueKart</h1>
            <p className="text-xs font-medium text-brand">Vani Stores - Madurai</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Bell className="w-6 h-6 text-slate-600 dark:text-slate-400" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full" />
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
            {user.name.charAt(0)}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 pt-6 max-w-lg mx-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-2">
        <div className="max-w-md mx-auto glass-card rounded-3xl p-2 flex items-center justify-between shadow-2xl">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center justify-center w-16 py-2 rounded-2xl transition-all",
                  isActive
                    ? "bg-brand text-white shadow-lg shadow-brand/20"
                    : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <tab.icon className={cn("w-6 h-6", isActive ? "text-white" : "text-slate-500")} />
                <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{tab.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
