'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Handshake, LayoutDashboard, ListTodo, Users, BotMessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: Users },
  { href: '/deals', label: 'Deals', icon: Handshake },
  { href: '/tasks', label: 'Tasks', icon: ListTodo },
];

function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname === item.href && 'bg-muted text-primary'
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden border-r bg-card md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <BotMessageSquare className="h-6 w-6 text-primary" />
            <span className="">SalesFlow</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <NavLinks />
          </nav>
        </div>
      </div>
    </aside>
  );
}


export function MobileSidebar() {
  return (
    <nav className="grid gap-2 text-lg font-medium">
      <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold mb-4">
        <BotMessageSquare className="h-6 w-6 text-primary" />
        <span className="">SalesFlow</span>
      </Link>
      <NavLinks />
    </nav>
  )
}
