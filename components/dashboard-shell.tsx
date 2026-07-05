'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight, BadgeCheck, BarChart3, BriefcaseBusiness, Building2, FileBadge2,
  LayoutDashboard, MessageSquare, Receipt, Settings2, ShieldCheck, Users,
  LogOut, Home, ShoppingCart, Send, Bookmark, Star, Settings, Package, ListChecks, Mail, ClipboardList,
} from 'lucide-react';
import { ActionLink, Badge, Card, Container } from './ui';
import { useAuth } from './auth-context';

type DashboardNavItem = {
  href: string;
  label: string;
  description: string;
  icon: ReactNode;
};

// ─── Expanded nav item definitions ───────────────────────────────────────────

export const agencyNavItems: DashboardNavItem[] = [
  { href: '/agency', label: 'Dashboard', description: 'Revenue, leads, and delivery overview.', icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: '/agency/orders', label: 'Orders', description: 'Manage active delivery and order pipeline.', icon: <ShoppingCart className="h-4 w-4" /> },
  { href: '/agency/proposals', label: 'Proposals', description: 'Browse client requests and submit bids.', icon: <Send className="h-4 w-4" /> },
  { href: '/agency/services', label: 'Services', description: 'Package offers, pricing, and delivery scope.', icon: <BriefcaseBusiness className="h-4 w-4" /> },
  { href: '/agency/projects', label: 'Projects', description: 'Kanban, milestones, files, and deadlines.', icon: <FileBadge2 className="h-4 w-4" /> },
  { href: '/agency/team', label: 'Team', description: 'Owners, managers, and permissions.', icon: <Users className="h-4 w-4" /> },
  { href: '/agency/reviews', label: 'Reviews', description: 'Client feedback on completed projects.', icon: <Star className="h-4 w-4" /> },
  { href: '/agency/wallet', label: 'Wallet', description: 'Escrow, payouts, invoices, and withdrawals.', icon: <Receipt className="h-4 w-4" /> },
  { href: '/agency/messages', label: 'Messages', description: 'Chat, voice notes, and video meetings.', icon: <MessageSquare className="h-4 w-4" /> },
  { href: '/agency/profile', label: 'Profile', description: 'Portfolio, services, reviews, and positioning.', icon: <Building2 className="h-4 w-4" /> },
  { href: '/agency/verification', label: 'Verification', description: 'Owner checks, legal docs, and business validation.', icon: <BadgeCheck className="h-4 w-4" /> },
  { href: '/agency/settings', label: 'Settings', description: 'Security, notifications, and integrations.', icon: <Settings className="h-4 w-4" /> },
];

export const adminNavItems: DashboardNavItem[] = [
  { href: '/admin', label: 'Dashboard', description: 'Marketplace health and operations overview.', icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: '/admin/agencies', label: 'Agencies', description: 'Verification queue and moderation.', icon: <Building2 className="h-4 w-4" /> },
  { href: '/admin/users', label: 'Users', description: 'Clients, agency members, and admins.', icon: <Users className="h-4 w-4" /> },
  { href: '/admin/services', label: 'Services', description: 'Review and approve service listings.', icon: <Package className="h-4 w-4" /> },
  { href: '/admin/orders', label: 'Orders', description: 'All platform orders and dispute tools.', icon: <ClipboardList className="h-4 w-4" /> },
  { href: '/admin/payments', label: 'Payments', description: 'Escrow flow, gateways, and withdrawals.', icon: <Receipt className="h-4 w-4" /> },
  { href: '/admin/disputes', label: 'Disputes', description: 'Refunds, escalations, and resolution states.', icon: <ShieldCheck className="h-4 w-4" /> },
  { href: '/admin/categories', label: 'Categories', description: 'Manage service categories and tags.', icon: <ListChecks className="h-4 w-4" /> },
  { href: '/admin/analytics', label: 'Analytics', description: 'Growth, conversion, and platform usage.', icon: <BarChart3 className="h-4 w-4" /> },
  { href: '/admin/cms', label: 'CMS', description: 'Homepage, blog, and legal content management.', icon: <Settings2 className="h-4 w-4" /> },
  { href: '/admin/email-templates', label: 'Email Templates', description: 'System notification templates.', icon: <Mail className="h-4 w-4" /> },
  { href: '/admin/audit-logs', label: 'Audit Logs', description: 'Administrative events and security trails.', icon: <ShieldCheck className="h-4 w-4" /> },
];

export const clientNavItems: DashboardNavItem[] = [
  { href: '/client', label: 'Dashboard', description: 'Projects, active briefs, and escrow summary.', icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: '/client/orders', label: 'My Orders', description: 'Track active, delivered, and completed orders.', icon: <ShoppingCart className="h-4 w-4" /> },
  { href: '/client/requests', label: 'Requests', description: 'Post custom requests and review agency bids.', icon: <Send className="h-4 w-4" /> },
  { href: '/client/briefs', label: 'Sourcing Briefs', description: 'Post briefs, request quotes, and define requirements.', icon: <BriefcaseBusiness className="h-4 w-4" /> },
  { href: '/client/proposals', label: 'Proposals', description: 'Review quotes and shortlist proposals.', icon: <FileBadge2 className="h-4 w-4" /> },
  { href: '/client/projects', label: 'Active Projects', description: 'Approve milestones and track deliverables.', icon: <Building2 className="h-4 w-4" /> },
  { href: '/client/saved', label: 'Saved', description: 'Bookmarked agencies and services.', icon: <Bookmark className="h-4 w-4" /> },
  { href: '/client/reviews', label: 'Reviews', description: 'Pending and submitted agency reviews.', icon: <Star className="h-4 w-4" /> },
  { href: '/client/wallet', label: 'Escrow & Wallet', description: 'Fund milestones, pay invoices, and view ledgers.', icon: <Receipt className="h-4 w-4" /> },
  { href: '/client/messages', label: 'Messages', description: 'Chat, call, and coordinate with teams.', icon: <MessageSquare className="h-4 w-4" /> },
  { href: '/client/settings', label: 'Settings', description: 'Profile, security, and notification preferences.', icon: <Settings className="h-4 w-4" /> },
];

// ─── Role-based label / title mapping ────────────────────────────────────────

const ROLE_CONFIG: Record<string, { label: string; title: string }> = {
  agency: { label: 'Agency Portal', title: 'Agency Dashboard' },
  admin: { label: 'Admin Panel', title: 'Admin Dashboard' },
  client: { label: 'Client Portal', title: 'Client Dashboard' },
};

const NAV_ITEMS: Record<string, DashboardNavItem[]> = {
  agency: agencyNavItems,
  admin: adminNavItems,
  client: clientNavItems,
};

// ─── Main DashboardShell component ───────────────────────────────────────────

type LegacyProps = {
  label: string;
  title: string;
  description: string;
  navItems: DashboardNavItem[];
  children: ReactNode;
  role?: never;
  currentPath?: never;
};

type RoleProps = {
  role: 'agency' | 'admin' | 'client';
  currentPath?: string;
  children: ReactNode;
  label?: never;
  title?: never;
  description?: never;
  navItems?: never;
};

type DashboardShellProps = LegacyProps | RoleProps;

export function DashboardShell(props: DashboardShellProps) {
  const { user, logout } = useAuth();

  // Resolve label, title, navItems from either mode
  let label: string;
  let title: string;
  let navItems: DashboardNavItem[];
  let currentPath: string | undefined;

  if ('role' in props && props.role) {
    const config = ROLE_CONFIG[props.role];
    label = config.label;
    title = config.title;
    navItems = NAV_ITEMS[props.role] ?? [];
    currentPath = props.currentPath;
  } else {
    label = (props as LegacyProps).label;
    title = (props as LegacyProps).title;
    navItems = (props as LegacyProps).navItems;
    currentPath = undefined;
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid gap-6 xl:grid-cols-[280px_1fr] xl:items-start">
          <aside className="rounded-3xl border border-border bg-card/80 p-4 shadow-soft backdrop-blur">
            <div className="rounded-2xl bg-foreground px-4 py-4 text-background">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-background/70">{label}</p>
              <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">{title}</h2>
              {user && (
                <div className="mt-3 pt-3 border-t border-background/20 text-xs text-background/80">
                  <p className="font-semibold text-background">{user.agencyName || user.name}</p>
                  <p className="opacity-75">{user.email}</p>
                  {user.role === 'agency' && (
                    <div className="mt-1.5 flex items-center gap-1">
                      <span className={`inline-block h-2 w-2 rounded-full ${user.status === 'Approved' ? 'bg-emerald-400' : user.status === 'Suspended' ? 'bg-rose-400' : 'bg-amber-400'}`} />
                      <span className="font-medium text-[10px] uppercase tracking-wider text-background">
                        {user.status || 'Pending'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
            <nav className="mt-4 grid gap-2">
              {navItems.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group rounded-2xl border border-border p-4 transition hover:bg-muted/70 ${isActive ? 'bg-brand-50 border-brand-200 dark:bg-brand-900/20 dark:border-brand-800' : 'bg-background/70'}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`rounded-2xl p-2 ${isActive ? 'bg-brand-100 text-brand-700 dark:bg-brand-800 dark:text-brand-300' : 'bg-accent text-foreground'}`}>
                        {item.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm font-semibold ${isActive ? 'text-brand-700 dark:text-brand-400' : 'text-foreground'}`}>{item.label}</span>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">{item.description}</span>
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}

              <hr className="my-2 border-border" />

              <Link href="/" className="group rounded-2xl border border-border bg-background/70 p-4 transition hover:bg-muted/70">
                <div className="flex items-start gap-3">
                  <span className="rounded-2xl bg-accent p-2 text-foreground"><Home className="h-4 w-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">View Public Site</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">Go back to visitor landing page.</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5" />
                </div>
              </Link>

              <button
                onClick={logout}
                className="group text-left w-full rounded-2xl border border-border bg-background/70 p-4 transition hover:bg-rose-50 dark:hover:bg-rose-950/20"
              >
                <div className="flex items-start gap-3">
                  <span className="rounded-2xl bg-rose-50 dark:bg-rose-950/30 p-2 text-rose-600"><LogOut className="h-4 w-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-rose-600">Sign Out</span>
                    <span className="mt-1 block text-xs leading-5 text-rose-500/80">Log out of your session.</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 text-rose-400 transition group-hover:translate-x-0.5" />
                </div>
              </button>
            </nav>
          </aside>
          <div className="space-y-6">
            {props.children}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function DashboardHero({
  title,
  description,
  status = 'Live',
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  description: string;
  status?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <Badge>{status}</Badge>
        <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">Agency-only</Badge>
      </div>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
      {(primaryHref || secondaryHref) ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {primaryHref ? <ActionLink href={primaryHref}>{primaryLabel ?? 'Primary action'}</ActionLink> : null}
          {secondaryHref ? (
            <ActionLink href={secondaryHref} variant="secondary">
              {secondaryLabel ?? 'Secondary action'}
            </ActionLink>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}

export default DashboardShell;
