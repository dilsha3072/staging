import { Sidebar } from '@/components/layout/sidebar';
import type { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 md:pl-64 bg-muted/30">
        {children}
      </main>
    </div>
  );
}
