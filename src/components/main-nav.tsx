'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from './ui/button';
import { Menu, ShieldCheck } from 'lucide-react';

export function MainNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/marketplace', label: 'Marketplace' },
    { 
      href: '/verified-lands', 
      label: 'Verified Lands', 
      icon: <ShieldCheck className="h-4 w-4 text-green-600 mr-1" /> 
    },
    { href: '/ai-center', label: 'AI Center' },
    { href: '/investment-analyzer', label: 'Investment Analyzer' },
    { href: '/compare', label: 'Compare' },
    { href: '/chat', label: 'Chat' },
  ];
  
  const allNavItems = [
    ...navItems,
    { href: '/dashboard/owner', label: 'Owner Dashboard' },
    { href: '/dashboard/admin', label: 'Admin Portal' },
  ];

  return (
    <div className="flex items-center gap-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-lg font-semibold mb-4"
            >
              <Icons.logo className="h-6 w-6 text-primary" />
              <span>LandConnect</span>
            </Link>
            {allNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-muted-foreground hover:text-foreground flex items-center',
                  pathname === item.href && 'text-foreground'
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold"
        >
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="font-bold text-primary">LandConnect</span>
        </Link>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'transition-colors hover:text-foreground flex items-center',
              pathname.startsWith(item.href)
                ? 'text-foreground'
                : 'text-muted-foreground'
            )}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
