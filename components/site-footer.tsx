import Link from 'next/link';
import { Container } from './ui';
import { brand, primaryNav, secondaryNav } from '@/lib/site-data';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 glass-card">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{brand.name}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
            An agency-only B2B marketplace built for verified service providers, enterprise buyers, and secure delivery.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Explore</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            {primaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Company</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            {secondaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-border/60 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {brand.name}. All rights reserved.</span>
        <span>Premium marketplace design system and frontend scaffold.</span>
      </Container>
    </footer>
  );
}
