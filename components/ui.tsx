import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-700 dark:text-brand-300">{eyebrow}</p> : null}
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{description}</p> : null}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('rounded-[1.6rem] border border-border/70 bg-card/90 p-6 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)] dark:hover:shadow-[0_24px_70px_rgba(0,0,0,0.28)]', className)}>
      {children}
    </div>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full border border-border bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-600 dark:text-slate-300', className)}>
      {children}
    </span>
  );
}

export function ActionLink({ href, children, variant = 'primary', className }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary'; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-background',
        variant === 'primary'
          ? 'bg-gradient-to-r from-blue-800 via-brand-600 to-brand-500 text-white shadow-[0_6px_24px_rgba(37,99,235,0.30)] hover:translate-y-[-1px] hover:shadow-[0_8px_28px_rgba(37,99,235,0.38)]'
          : 'border border-border bg-background/80 text-foreground hover:bg-muted/60 hover:translate-y-[-1px]',
        className
      )}
    >
      {children}
      <ChevronRight className="h-4 w-4" />
    </Link>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-5">
      <p className="text-2xl font-semibold tracking-tight text-foreground">{value}</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
    </Card>
  );
}
