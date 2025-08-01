'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Handshake, LayoutDashboard, ListTodo, Users, BotMessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted',
            pathname === item.href && 'bg-muted text-primary'
          )}
        >
          <item.icon className="h-5 w-5" />
          <span>{item.label}</span>
        </Link>
      ))}
    </>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-card border-r fixed h-full z-40">
      <div className="flex items-center h-16 border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <BotMessageSquare className="h-6 w-6 text-primary" />
          <span className="">SalesFlow</span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <TooltipProvider>
           {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center justify-center rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted aspect-square',
                  )}
                >
                  <item.icon className="h-5 w-5" />
                   <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
      <nav className="flex-1 p-4 space-y-2">
        <NavLinks />
      </nav>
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
