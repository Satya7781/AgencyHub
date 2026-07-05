'use client';

import Link from 'next/link';
import { Menu, Plus, ArrowRight, LogOut, LayoutDashboard } from 'lucide-react';
import { Container, ActionLink, Badge } from './ui';
import { ThemeToggle } from './theme-toggle';
import { brand, primaryNav } from '@/lib/site-data';
import { useAuth } from './auth-context';

export function SiteHeader() {
  const { user, logout } = useAuth();

  const getDashboardHref = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'agency') return '/agency';
    return '/client';
  };

  const getDashboardLabel = () => {
    if (!user) return '';
    if (user.role === 'admin') return 'Admin Panel';
    if (user.role === 'agency') return 'Agency Portal';
    return 'Client Portal';
  };

  return (
    <header className="sticky top-0 z-50 glass-card transition-hover">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-[1.1rem] bg-foreground text-background shadow-[0_16px_30px_rgba(15,23,42,0.2)]">
              <Plus className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold tracking-tight">{brand.name}</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">Agency-only marketplace</span>
            </span>
          </Link>
          <Badge className="hidden md:inline-flex">Verified agencies only</Badge>
        </div>

        <nav className="hidden items-center gap-1 lg:flex transition-hover">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-muted/60 hover:text-foreground dark:text-slate-300">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ActionLink href="/search" variant="secondary" className="transition-hover">
            Search agencies
          </ActionLink>
          {user ? (
            <div className="flex items-center gap-2">
              <ActionLink href={getDashboardHref()} className="flex items-center gap-1">
                <LayoutDashboard className="h-4 w-4" />
                {getDashboardLabel()}
              </ActionLink>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted/70"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          ) : (
            <ActionLink href="/auth/sign-in">Sign in</ActionLink>
          )}
          <ThemeToggle />
        </div>

        <details className="group md:hidden">
          <summary className="flex list-none items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground cursor-pointer">
            <Menu className="h-4 w-4" />
            Menu
          </summary>
          <div className="absolute right-4 mt-3 w-[calc(100vw-2rem)] max-w-xs rounded-[1.5rem] border border-border bg-background p-4 shadow-soft">
            <div className="space-y-1">
              {primaryNav.map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/70">
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <ActionLink href="/search" variant="secondary">
                Search
              </ActionLink>
              {user ? (
                <>
                  <ActionLink href={getDashboardHref()}>{getDashboardLabel()}</ActionLink>
                  <button
                    onClick={logout}
                    className="flex items-center justify-center gap-2 rounded-full border border-border bg-background py-2 text-sm font-semibold text-foreground transition hover:bg-muted/70 w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </>
              ) : (
                <ActionLink href="/auth/sign-in">Sign in</ActionLink>
              )}
            </div>
            <div className="mt-4 flex justify-end">
              <ThemeToggle />
            </div>
          </div>
        </details>
      </Container>
    </header>
  );
}
