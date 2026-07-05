'use client';

import { useState } from 'react';
import { 
  ArrowUpRight, 
  BadgeCheck, 
  BriefcaseBusiness, 
  CalendarDays, 
  CircleDollarSign, 
  Clock3, 
  FileText, 
  MessageSquare, 
  Receipt, 
  Sparkles, 
  Star, 
  Users,
  Plus,
  X
} from 'lucide-react';
import { Card, Badge, StatCard, SectionHeading } from './ui';
import { DashboardHero, DashboardShell, clientNavItems } from './dashboard-shell';

const initialClientBriefs = [
  { title: 'SaaS Platform Redesign', budget: '$25,000', status: 'Sourcing', replies: 5 },
  { title: 'AI Recommendation Agent', budget: '$15,000', status: 'Shortlisting', replies: 4 },
  { title: 'B2B Paid Ad Automation', budget: '$8,000/mo', status: 'Reviewing', replies: 3 },
];

const activeClientProjects = [
  { name: 'Northbridge SaaS Rebrand', agency: 'Northstar Studio', status: 'Milestone 2 QA', budget: '$24k', releaseDue: 'Aug 02' },
  { name: 'Enterprise Web Refresh', agency: 'Axiom Works', status: 'In Development', budget: '$42k', releaseDue: 'Jul 30' },
];

function MetricGrid({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <StatCard key={item.label} {...item} />
      ))}
    </div>
  );
}

export function ClientDashboardPage() {
  return (
    <DashboardShell label="Client space" title="Client dashboard" description="Source talent, review proposals, release escrow, and coordinate with verified agencies." navItems={clientNavItems}>
      <DashboardHero title="Welcome back to your workspace" description="Manage your active B2B campaigns, hire specialized agencies, and view real-time project milestones securely from your buyer dashboard." primaryHref="/client/briefs" primaryLabel="Post new brief" secondaryHref="/client/proposals" secondaryLabel="View proposals" />
      <MetricGrid items={[
        { label: 'Active briefs', value: '3' },
        { label: 'Proposals received', value: '12' },
        { label: 'Funds in escrow', value: '$86.4k' },
        { label: 'Agencies shortlisted', value: '5' },
      ]} />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <SectionHeading eyebrow="Sourcing" title="Active project briefs" description="View and manage open requests for proposals sent to verified agencies." />
          <div className="mt-6 grid gap-3">
            {initialClientBriefs.map((brief) => (
              <div key={brief.title} className="rounded-2xl border border-border bg-background/70 p-4 transition-hover">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-foreground">{brief.title}</p>
                    <p className="mt-1 text-sm text-slate-500">Budget: {brief.budget}</p>
                  </div>
                  <Badge>{brief.status}</Badge>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>{brief.replies} agency replies</span>
                  <span className="flex items-center gap-1 text-brand-600 font-medium">Review bids <ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeading eyebrow="Payments" title="Milestone Escrow" description="Track client funds held securely pending deliverable verification." />
          <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Escrow balance: $86,400', 'Paid this month: $34,000', 'Next milestone due: Aug 02', 'Total invoices: 12'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <CircleDollarSign className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function ClientBriefsPage() {
  const [briefs, setBriefs] = useState(initialClientBriefs);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [title, setTitle] = useState('');
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState('Web Development');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !budget) return;

    const newBrief = {
      title,
      budget,
      status: 'Sourcing',
      replies: 0,
    };

    setBriefs([newBrief, ...briefs]);
    
    // reset form
    setTitle('');
    setBudget('');
    setCategory('Web Development');
    setIsFormOpen(false);
  };

  return (
    <DashboardShell label="Client space" title="Sourcing briefs" description="Define project parameters, set budgets, and send invites to verified agencies." navItems={clientNavItems}>
      <DashboardHero title="Scoping & briefs catalog" description="Post detailed requirements for engineering, strategy, design, or marketing sprints to get qualified responses." primaryHref="" primaryLabel="" secondaryHref="/directory" secondaryLabel="Browse directory" />
      
      <div className="flex justify-between items-center gap-3">
        <h2 className="text-xl font-display font-semibold text-foreground">Project Briefs ({briefs.length})</h2>
        {!isFormOpen && (
          <button 
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2.5 text-xs font-semibold text-background transition hover:opacity-90 shadow"
          >
            <Plus className="h-4 w-4" />
            Post New Brief
          </button>
        )}
      </div>

      {isFormOpen && (
        <Card className="p-6 relative border border-brand-200 dark:border-brand-900/30">
          <button 
            type="button" 
            onClick={() => setIsFormOpen(false)}
            className="absolute right-4 top-4 text-slate-400 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-3">Define Project Brief</h3>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Project / Brief Title
                <input 
                  required
                  type="text"
                  placeholder="e.g. Next.js Commerce Handoff"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Project Budget
                <input 
                  required
                  type="text"
                  placeholder="e.g. $15,000 or $10k/mo"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Category
                <select
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500 w-full"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Brand Strategy">Brand Strategy</option>
                  <option value="Performance Marketing">Performance Marketing</option>
                  <option value="Product Design">Product Design</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Apps">Mobile Apps</option>
                  <option value="AI Automation">AI Automation</option>
                </select>
              </label>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="submit" 
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition hover:opacity-90"
              >
                Publish Brief
              </button>
              <button 
                type="button" 
                onClick={() => setIsFormOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-muted/70"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Brief parameters</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Scope & deliverables builder', 'Budget ranges and pricing models', 'Preferred agency locations', 'Required verification badges', 'Timeline and SLA expectations'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <BadgeCheck className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Active postings</p>
          <div className="mt-4 grid gap-4 text-sm text-slate-600 dark:text-slate-300">
            {briefs.map((brief, index) => (
              <div key={`${brief.title}-${index}`} className="flex items-center gap-3 rounded-2xl border border-border bg-background/70 px-4 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-semibold text-foreground">0{index + 1}</span>
                <span className="flex-1 font-medium text-foreground">{brief.title} (Budget: {brief.budget})</span>
                <Badge>{brief.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function ClientProposalsPage() {
  return (
    <DashboardShell label="Client space" title="Agency proposals" description="Evaluate bids, compare estimates, and review agency match scores." navItems={clientNavItems}>
      <DashboardHero title="Review & select proposals" description="View details, pitch decks, and milestone scopes submitted by interested agencies." primaryHref="/client/projects" primaryLabel="View active contracts" secondaryHref="/client/briefs" secondaryLabel="Back to briefs" />
      <div className="grid gap-6 lg:grid-cols-2">
        {[
          { agency: 'Northstar Studio', brief: 'SaaS Platform Redesign', score: '98% match', price: '$22,500', note: 'Top-rated design agency with 3 relevant SaaS case studies.' },
          { agency: 'Signal Forge', brief: 'B2B Paid Ad Automation', score: '94% match', price: '$7,500/mo', note: 'Strong analytics track record and custom dashboard plan.' },
          { agency: 'Axiom Works', brief: 'SaaS Platform Redesign', score: '91% match', price: '$26,000', note: 'Next.js experts with composable checkout template.' },
          { agency: 'Atlas AI Lab', brief: 'AI Recommendation Agent', score: '99% match', price: '$14,500', note: 'Specialists in vector database integration and prompt pipelines.' },
        ].map((item) => (
          <Card key={`${item.agency}-${item.brief}`} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold tracking-tight text-foreground">{item.agency}</h3>
                <p className="mt-1 text-sm text-slate-500">Brief: {item.brief}</p>
              </div>
              <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">{item.score}</Badge>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.note}</p>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold">
              <span className="text-foreground">{item.price}</span>
              <button type="button" className="inline-flex items-center gap-1 text-brand-600 hover:opacity-85">Accept proposal <ArrowUpRight className="h-4 w-4" /></button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function ClientProjectsPage() {
  const [projects, setProjects] = useState(activeClientProjects);

  const handleRelease = (projectName: string) => {
    alert(`Milestone payment released successfully for project: ${projectName}`);
    setProjects(projects.map(p => p.name === projectName ? { ...p, status: 'Released / Paid' } : p));
  };

  return (
    <DashboardShell label="Client space" title="Active projects" description="Track project boards, sign off milestones, and audit deliverables." navItems={clientNavItems}>
      <DashboardHero title="Project workspace & verification" description="Audit live milestones, examine files, and authorize payments only after design/code verification." primaryHref="/client/messages" primaryLabel="Chat with teams" secondaryHref="/client/wallet" secondaryLabel="Manage budget" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <SectionHeading eyebrow="Delivery" title="Contract milestones" description="Milestone status, due dates, and release controls." />
          <div className="mt-6 grid gap-4">
            {projects.map((project) => (
              <div key={project.name} className="rounded-2xl border border-border bg-background/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{project.name}</h4>
                    <p className="text-sm text-slate-500">Agency: {project.agency}</p>
                  </div>
                  <Badge className={project.status === 'Released / Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-brand-50 text-brand-700'}>
                    {project.status}
                  </Badge>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600 dark:text-slate-300">Escrow: {project.budget}</span>
                  {project.status.includes('QA') ? (
                    <button 
                      type="button" 
                      onClick={() => handleRelease(project.name)}
                      className="rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background transition hover:opacity-90"
                    >
                      Approve & Release
                    </button>
                  ) : project.status === 'Released / Paid' ? (
                    <span className="text-xs text-emerald-600 font-semibold">Payment completed</span>
                  ) : (
                    <span className="text-xs text-slate-400">Release pending delivery</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeading eyebrow="Files" title="Deliverables & Handoffs" description="Review uploaded assets, code repos, and Figma frames." />
          <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Figma Prototype - V2 SaaS', 'Technical Architecture Blueprint', 'Github Codebase Access Link', 'QA Testing Matrix and Reports'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <CalendarDays className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function ClientWalletPage() {
  return (
    <DashboardShell label="Client space" title="Escrow & billing" description="Manage credit cards, platform ledger, milestone payments, and deposit history." navItems={clientNavItems}>
      <DashboardHero title="Wallet operations & invoices" description="Safeguard your project funds in fully regulated escrow accounts before releasing them to agencies." primaryHref="/client/projects" primaryLabel="View milestones" secondaryHref="/client" secondaryLabel="Back to dashboard" />
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Available balance', value: '$24.5k', icon: <CircleDollarSign className="h-5 w-5" /> },
          { title: 'Held in escrow', value: '$86.4k', icon: <Clock3 className="h-5 w-5" /> },
          { title: 'Invoices paid', value: '18', icon: <FileText className="h-5 w-5" /> },
        ].map((item) => (
          <Card key={item.title} className="p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-foreground">{item.icon}</div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{item.title}</p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground">{item.value}</p>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function ClientMessagesPage() {
  return (
    <DashboardShell label="Client space" title="Messages & chat" description="Secure chat, video sessions, and meeting schedules with shortlisted agencies." navItems={clientNavItems}>
      <DashboardHero title="Communication center" description="Maintain full audit trails, record voice notes, and coordinate schedules directly with agency managers." primaryHref="/client/projects" primaryLabel="View project boards" secondaryHref="/client/proposals" secondaryLabel="View proposals" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Active chats</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Chat with Northstar Studio (Mia Carter)', 'Milestone check-in with Axiom Works', 'Quote clarification - Signal Forge', 'Support ticket - Escrow query'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3 transition-hover">{item}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Coordination features</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['1-on-1 audio/video call integration', 'Direct document & contract uploads', 'Automated meeting schedulers', 'Threaded topic summaries'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <Sparkles className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
