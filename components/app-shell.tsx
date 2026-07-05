'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isWorkspaceRoute = pathname.startsWith('/agency') || pathname.startsWith('/admin') || pathname.startsWith('/client');

  return (
    <>
      {!isWorkspaceRoute ? <SiteHeader /> : null}
      <main className="fade-in">{children}</main>
      {!isWorkspaceRoute ? <SiteFooter /> : null}
    </>
  );
}
