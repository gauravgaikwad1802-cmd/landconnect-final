'use client';

import { usePathname } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const publicRoutes = ['/', '/login', '/signup', '/terms', '/privacy'];

  if (publicRoutes.includes(pathname)) {
    return <>{children}</>;
  }

  // All other routes get the main app layout
  return <AppLayout>{children}</AppLayout>;
}
