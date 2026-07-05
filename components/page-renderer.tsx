'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  ChartColumnBig,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  FileText,
  Globe2,
  KanbanSquare,
  LayoutDashboard,
  MessageSquare,
  Search as SearchIcon,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from 'lucide-react';
import { ActionLink, Badge, Card, Container, SectionHeading, StatCard } from './ui';
import {
  activityFeed,
  blogPosts,
  careers,
  categories,
  dashboardHighlights,
  faqs,
  featuredAgencies,
  featuredServices,
  featuredStats,
  marketplaceModules,
  pricingPlans,
  processSteps,
  securityControls,
  testimonials,
} from '@/lib/site-data';
import type { RouteDefinition } from '@/lib/routes';
import { ClientDashboardPage } from './client-pages';
import { AgencyDashboardPage, AdminDashboardPage } from './agency-admin-pages';
import { useAuth } from './auth-context';

function formatSlug(value: string) {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function routeSlug(slug: string[]) {
  return slug.length ? slug[slug.length - 1] : '';
}

function pageHero(route: RouteDefinition, slug: string[]) {
  const dynamicTitle = route.path.includes(':slug') ? formatSlug(routeSlug(slug)) : route.title;
  return {
    title: dynamicTitle,
    description: route.description,
    eyebrow: route.eyebrow,
  };
}

function PageHero({
  eyebrow,
  title,
  description,
  primaryHref = '/search',
  primaryLabel = 'Start exploring',
  secondaryHref = '/auth/sign-up',
  secondaryLabel = 'Create account',
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="pt-14 sm:pt-20">
      <Container>
        <div className="max-w-4xl">
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href={primaryHref}>{primaryLabel}</ActionLink>
            <ActionLink href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FeatureGrid({ items }: { items: { title: string; description: string; icon: ReactNode }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Card key={item.title} className="h-full p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-foreground">{item.icon}</div>
          <h3 className="mt-4 font-semibold tracking-tight text-foreground">{item.title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
        </Card>
      ))}
    </div>
  );
}

function AgencyGrid({ agencies }: { agencies: any[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
      {agencies.slice(0, 4).map((agency) => (
        <Card key={agency.id || agency.name} className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
                {agency.badge || 'Verified Agency'}
              </Badge>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                <Star className="h-4 w-4 fill-current text-amber-500" />
                {agency.rating || 5.0}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{agency.agencyName || agency.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{agency.category || 'Agency Speciality'} · {agency.location || 'Remote'}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 line-clamp-3">{agency.description || 'No description available.'}</p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-sm text-slate-600 dark:text-slate-300">
            <span>{agency.projects || 0} projects</span>
            <span>From {agency.startingAt || '$1,000'}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

function HomePage() {
  const [services, setServices] = useState<any[]>([]);
  const [agencies, setAgencies] = useState<any[]>([]);

  useEffect(() => {
    // Fetch active services
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (data.services) {
          // Filter only services whose agency is Approved
          const approved = data.services.filter((s: any) => s.agencyStatus === 'Approved');
          setServices(approved);
        }
      })
      .catch((e) => console.error(e));

    // Fetch approved agencies
    fetch('/api/agencies')
      .then((res) => res.json())
      .then((data) => {
        if (data.agencies) {
          const approved = data.agencies.filter((a: any) => a.status === 'Approved');
          setAgencies(approved);
        }
      })
      .catch((e) => console.error(e));
  }, []);

  const features = [
    { title: 'Verified agencies', description: 'Every provider is a business with owners, team members, and governance.', icon: <BadgeCheck className="h-5 w-5 text-brand-600" /> },
    { title: 'Escrow-backed hiring', description: 'Protect milestones, invoices, and releases with secure payment controls.', icon: <CircleDollarSign className="h-5 w-5 text-brand-600" /> },
    { title: 'AI shortlist engine', description: 'Recommend agencies using budgets, category fit, geography, and risk signals.', icon: <Bot className="h-5 w-5 text-brand-600" /> },
    { title: 'Project delivery workspace', description: 'Run boards, tasks, files, meetings, and reporting in one place.', icon: <KanbanSquare className="h-5 w-5 text-brand-600" /> },
    { title: 'Enterprise controls', description: 'RBAC, auditing, and compliance-first workflows for procurement teams.', icon: <ShieldCheck className="h-5 w-5 text-brand-600" /> },
    { title: 'Modern client UX', description: 'Responsive, accessible flows tuned for desktop, tablet, and mobile.', icon: <Sparkles className="h-5 w-5 text-brand-600" /> },
  ];

  return (
    <div>
      <section className="pt-14 sm:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <Badge>Agency-only B2B marketplace</Badge>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-7xl">
                A premium marketplace for verified agencies and serious buyers.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                AgencyHub combines search, hiring, project delivery, escrow, messaging, and AI-assisted matching into one enterprise-ready platform.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ActionLink href="/directory">Browse agencies</ActionLink>
                <ActionLink href="/auth/sign-up" variant="secondary">
                  Join as an agency
                </ActionLink>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {featuredStats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </div>
            </div>

            <Card className="relative overflow-hidden p-6 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(22,180,142,0.14),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(2,132,199,0.08),_transparent_36%)]" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <Badge>Live marketplace</Badge>
                  <span className="text-sm font-medium text-slate-500">Updated in real time</span>
                </div>
                <div className="mt-6 rounded-3xl border border-border bg-background/80 p-5 shadow-soft">
                  <p className="text-sm text-slate-500">AI match score</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <p className="font-display text-4xl font-semibold tracking-tight">97%</p>
                    <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">Enterprise fit</Badge>
                  </div>
                  <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                    {['Verified agency owners', 'Milestone escrow', 'Role-based collaboration', 'Audit-ready invoices'].map((item) => (
                      <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/70 px-4 py-3">
                        <CheckCircle2 className="h-4 w-4 text-brand-600" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {services.length > 0 ? (
                    services.slice(0, 2).map((service) => (
                      <div key={service.id} className="rounded-3xl border border-border bg-background/80 p-5 text-sm shadow-soft">
                        <p className="font-semibold text-foreground line-clamp-1">{service.title}</p>
                        <p className="mt-2 text-xs text-slate-500 flex items-center gap-1 font-medium">
                          <BadgeCheck className="h-3 w-3 text-brand-600 fill-brand-100 dark:fill-brand-950/20" />
                          {service.agencyName}
                        </p>
                        <p className="mt-3 flex items-center justify-between text-slate-600 dark:text-slate-300 font-semibold">
                          <span className="text-brand-600">{service.price}</span>
                          <span className="text-[11px] font-normal text-slate-500">{service.deliveryTime}</span>
                        </p>
                      </div>
                    ))
                  ) : (
                    featuredServices.map((service) => (
                      <div key={service.title} className="rounded-3xl border border-border bg-background/80 p-5 text-sm shadow-soft">
                        <p className="font-semibold text-foreground">{service.title}</p>
                        <p className="mt-2 text-slate-500">{service.agency}</p>
                        <p className="mt-3 flex items-center justify-between text-slate-600 dark:text-slate-300">
                          <span>{service.budget}</span>
                          <span>{service.delivery}</span>
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <SectionHeading eyebrow="Why it works" title="A marketplace designed for trust, speed, and scale." description="AgencyHub is intentionally agency-only so every seller is accountable, team-based, and ready for procurement-grade collaboration." />
          <div className="mt-10">
            <FeatureGrid items={features} />
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <SectionHeading eyebrow="Explore the network" title="High-quality agencies across the categories buyers actually need." />
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <Badge key={category} className="bg-background/80 px-4 py-2 text-slate-600 dark:text-slate-300">
                {category}
              </Badge>
            ))}
          </div>
          <div className="mt-8">
            <AgencyGrid agencies={agencies.length > 0 ? agencies : featuredAgencies} />
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <SectionHeading eyebrow="Platform modules" title="Everything needed to source, hire, and deliver agency work." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {marketplaceModules.map((module) => (
              <Card key={module.title} className="h-full p-6">
                <h3 className="font-semibold tracking-tight">{module.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{module.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <SectionHeading eyebrow="Delivery flow" title="From discovery to completion in four clear steps." />
          <div className="mt-10 grid gap-6 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Card key={step.title} className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">0{index + 1}</p>
                <h3 className="mt-4 font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <SectionHeading eyebrow="Customer proof" title="Trusted by teams that need higher standards." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="p-6">
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">“{testimonial.quote}”</p>
                <p className="mt-5 font-semibold tracking-tight text-foreground">{testimonial.author}</p>
                <p className="mt-1 text-sm text-slate-500">{testimonial.company}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <Card className="grid gap-6 p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Ready to launch</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">Bring your agency to a marketplace that values trust and quality.</h2>
              <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Build a verified profile, showcase your team, and win work through a premium experience designed for modern B2B buying.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ActionLink href="/auth/sign-up">Create account</ActionLink>
              <ActionLink href="/pricing" variant="secondary">View pricing</ActionLink>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}

function DirectoryPage({ title, description }: { title: string; description: string }) {
  const [agencies, setAgencies] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/agencies')
      .then((res) => res.json())
      .then((data) => {
        if (data.agencies) {
          // Show only Approved agencies in directory
          const approved = data.agencies.filter((a: any) => a.status === 'Approved');
          setAgencies(approved);
        }
      })
      .catch((e) => console.error(e));
  }, []);

  return (
    <div>
      <PageHero eyebrow="Directory" title={title} description={description} />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <Card className="h-fit p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Filters</p>
            <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              {['Category', 'Budget', 'Ratings', 'Location', 'Verification', 'Delivery model'].map((item) => (
                <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
              ))}
            </div>
          </Card>
          <div>
            <div className="grid gap-6 xl:grid-cols-2">
              {agencies.length > 0 ? (
                agencies.map((agency) => (
                  <Card key={agency.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
                        {agency.badge || 'Verified Agency'}
                      </Badge>
                      <span className="text-sm font-semibold">{agency.rating || 5.0} <Star className="inline-block h-4 w-4 fill-current text-amber-500" /></span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{agency.agencyName || agency.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">{agency.category || 'Web Development'} · {agency.location}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 line-clamp-3">{agency.description}</p>
                    <div className="mt-6 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                      <span>{agency.projects || 0} projects</span>
                      <span>From {agency.startingAt || '$1,000'}</span>
                    </div>
                  </Card>
                ))
              ) : (
                featuredAgencies.map((agency) => (
                  <Card key={agency.name} className="p-6">
                    <div className="flex items-center justify-between">
                      <Badge>{agency.badge}</Badge>
                      <span className="text-sm font-semibold">{agency.rating} <Star className="inline-block h-4 w-4 fill-current text-amber-500" /></span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{agency.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">{agency.category} · {agency.location}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{agency.description}</p>
                    <div className="mt-6 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                      <span>{agency.projects} projects</span>
                      <span>From {agency.startingAt}</span>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function SearchPage({ title, description }: { title: string; description: string }) {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [onlyVerified, setOnlyVerified] = useState(false);

  useEffect(() => {
    fetch('/api/agencies')
      .then((res) => res.json())
      .then((data) => {
        if (data.agencies) {
          setAgencies(data.agencies);
        }
      })
      .catch((e) => console.error(e));
  }, []);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const filteredAgencies = (agencies.length > 0 ? agencies : featuredAgencies).filter((agency) => {
    const name = agency.agencyName || agency.name || '';
    const desc = agency.description || '';
    const loc = agency.location || '';
    const cat = agency.category || 'Web Development';

    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(cat);

    const matchesVerification = !onlyVerified || agency.status === 'Approved' || agency.badge === 'Top Rated' || agency.badge === 'Verified Agency';

    return matchesSearch && matchesCategory && matchesVerification;
  });

  return (
    <div>
      <PageHero eyebrow="Search" title={title} description={description} />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <Card className="h-fit p-6">
            <div className="flex items-center gap-2 rounded-2xl bg-muted/70 px-4 py-3 text-slate-500 mb-5">
              <SearchIcon className="h-4 w-4" />
              <input
                type="text"
                placeholder="Search agencies or location..."
                className="bg-transparent border-none outline-none text-sm text-foreground w-full placeholder-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Categories</p>
            <div className="grid gap-2 mb-6 text-sm">
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 cursor-pointer text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                    className="h-4 w-4 rounded border-border bg-background text-brand-600 focus:ring-brand-500"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Trust filter</p>
            <label className="flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3 cursor-pointer text-sm">
              <span>Verified Only</span>
              <input
                type="checkbox"
                checked={onlyVerified}
                onChange={(e) => setOnlyVerified(e.target.checked)}
                className="h-4 w-4 rounded border-border bg-background text-brand-600 focus:ring-brand-500"
              />
            </label>
          </Card>

          <div className="grid gap-6">
            {filteredAgencies.length > 0 ? (
              filteredAgencies.map((agency, index) => (
                <Card key={`${agency.id || agency.name}-${index}`} className="p-6 hover:shadow-soft transition-all duration-200">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <Badge className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
                          {agency.badge || 'Verified Agency'}
                        </Badge>
                        <span className="text-sm text-slate-500">{agency.location}</span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                          <Star className="h-4 w-4 fill-current text-amber-500" />
                          {agency.rating || 5.0}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{agency.agencyName || agency.name}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{agency.description || 'No description available.'}</p>
                    </div>
                    <div className="rounded-3xl border border-border bg-muted/50 p-5 text-sm min-w-[200px] shrink-0">
                      <p className="font-semibold text-foreground">Estimate Fit</p>
                      <p className="mt-2 text-slate-500">From {agency.startingAt || '$1,000'}</p>
                      <p className="mt-2 text-slate-500">{agency.projects || 0} projects delivered</p>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center p-12 border border-dashed border-border rounded-3xl text-slate-400">
                No agencies match your current search filters.
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

function PricingPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="Pricing" title={title} description={description} />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card key={plan.name} className={plan.featured ? 'border-brand-300 shadow-[0_20px_60px_rgba(22,180,142,0.12)]' : ''}>
              <Badge className={plan.featured ? 'border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200' : ''}>{plan.name}</Badge>
              <p className="mt-5 font-display text-4xl font-semibold tracking-tight">{plan.price}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{plan.description}</p>
              <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-600" />
                    {feature}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {faqs.map((faq) => (
            <Card key={faq.question} className="p-6">
              <p className="font-semibold tracking-tight">{faq.question}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}

function BlogIndexPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="Blog" title={title} description={description} />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-8">
            <Badge>Featured article</Badge>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">{blogPosts[0].title}</h2>
            <p className="mt-3 text-sm text-slate-500">{blogPosts[0].category} · {blogPosts[0].date}</p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">{blogPosts[0].excerpt}</p>
            <ActionLink href={`/blog/${blogPosts[0].slug}`} variant="secondary">Read article</ActionLink>
          </Card>
          <div className="grid gap-6">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.slug} className="p-6">
                <Badge>{post.category}</Badge>
                <h3 className="mt-4 font-semibold tracking-tight">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{post.date}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function DetailPage({ title, description, slug, kind }: { title: string; description: string; slug: string; kind: 'blog' | 'agency' | 'service' }) {
  return (
    <div>
      <PageHero eyebrow={kind === 'blog' ? 'Blog detail' : kind === 'agency' ? 'Agency profile' : 'Service page'} title={title} description={description} primaryHref="/search" primaryLabel="Explore more" secondaryHref="/contact" secondaryLabel="Talk to sales" />
      <Container className="pt-8">
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Card className="p-8">
            <div className="flex flex-wrap gap-3">
              <Badge>{formatSlug(slug)}</Badge>
              <Badge className="bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-200">Verified</Badge>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">Premium detail view</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              This page structure is ready for rich agency, service, and editorial content including portfolios, case studies, team members, pricing tables, reviews, and action flows.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {['Overview', 'Portfolio', 'Reviews', 'Team', 'FAQs', 'CTAs'].map((item) => (
                <div key={item} className="rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm font-medium">{item}</div>
              ))}
            </div>
          </Card>
          <Card className="p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Related</p>
            <div className="mt-5 grid gap-4">
              {kind === 'blog'
                ? blogPosts.map((item) => (
                    <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-2xl border border-border bg-background/70 p-4 transition hover:bg-muted/60">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.excerpt}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </div>
                    </Link>
                  ))
                : featuredAgencies.map((item) => (
                    <Link
                      key={item.name}
                      href={kind === 'agency' ? `/agencies/${item.name.toLowerCase().replace(/\s+/g, '-')}` : `/services/${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="rounded-2xl border border-border bg-background/70 p-4 transition hover:bg-muted/60"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{item.description}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </div>
                    </Link>
                  ))}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

function AuthPage({ routePath, title, description }: { routePath: string; title: string; description: string }) {
  const isSignIn = routePath === '/auth/sign-in';
  const router = useRouter();
  const { login, register } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'client' | 'agency'>('client');
  
  // Agency specifics
  const [agencyName, setAgencyName] = useState('');
  const [location, setLocation] = useState('Remote');
  const [agencyDescription, setAgencyDescription] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    if (isSignIn) {
      const res = await login(email, password);
      setIsLoading(false);
      if (res.success) {
        // Fetch session to figure out where to redirect
        const session = JSON.parse(localStorage.getItem('agencyhub_session') || '{}');
        if (session.role === 'admin') router.push('/admin');
        else if (session.role === 'agency') router.push('/agency');
        else router.push('/client');
      } else {
        setErrorMsg(res.error || 'Invalid credentials');
      }
    } else {
      const regData: any = { email, password, role, name };
      if (role === 'agency') {
        regData.agencyName = agencyName;
        regData.location = location;
        regData.description = agencyDescription;
      }
      const res = await register(regData);
      setIsLoading(false);
      if (res.success) {
        if (role === 'agency') router.push('/agency/verification');
        else router.push('/client');
      } else {
        setErrorMsg(res.error || 'Registration failed');
      }
    }
  };

  return (
    <div>
      <PageHero 
        eyebrow="Authentication" 
        title={isSignIn ? "Sign in to your workspace" : "Create your account"} 
        description={isSignIn ? "Access your B2B briefs, services catalog, and escrow releases." : "Join verified agencies and enterprise buyers on a premium marketplace."}
        primaryHref={isSignIn ? "/auth/sign-up" : "/auth/sign-in"}
        primaryLabel={isSignIn ? "Need an account? Sign up" : "Already registered? Sign in"}
        secondaryHref="/faq"
        secondaryLabel="Read safety FAQ"
      />
      <Container className="pt-8">
        <div className="mx-auto max-w-xl">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-display font-semibold text-foreground border-b border-border pb-3">
                {isSignIn ? 'Welcome back' : 'Get started today'}
              </h2>

              {errorMsg && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-sm font-semibold rounded-2xl border border-rose-200 dark:border-rose-800/30">
                  {errorMsg}
                </div>
              )}

              {!isSignIn && (
                <>
                  <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                    Full Name
                    <input 
                      required
                      type="text"
                      className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500" 
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                    I am a...
                    <select
                      className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500 w-full"
                      value={role}
                      onChange={(e: any) => setRole(e.target.value)}
                    >
                      <option value="client">Client (Enterprise Buyer)</option>
                      <option value="agency">Agency (Service Provider)</option>
                    </select>
                  </label>

                  {role === 'agency' && (
                    <div className="border border-dashed border-border rounded-2xl p-4 space-y-4 bg-muted/20">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Agency Information</p>
                      
                      <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                        Agency Legal Name
                        <input 
                          required
                          type="text"
                          className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500" 
                          placeholder="Northstar Studio"
                          value={agencyName}
                          onChange={(e) => setAgencyName(e.target.value)}
                        />
                      </label>

                      <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                        Agency Location
                        <input 
                          required
                          type="text"
                          className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500" 
                          placeholder="New York, US"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                        />
                      </label>

                      <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                        Short Pitch / Description
                        <textarea 
                          required
                          className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500 min-h-20" 
                          placeholder="Brief description of your agency's expert capabilities."
                          value={agencyDescription}
                          onChange={(e) => setAgencyDescription(e.target.value)}
                        />
                      </label>
                    </div>
                  )}
                </>
              )}

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Email Address
                <input 
                  required
                  type="email"
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500" 
                  placeholder="name@company.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Password
                <input 
                  required
                  type="password"
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-brand-500" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <button 
                type="submit" 
                disabled={isLoading}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-foreground px-5 py-3.5 text-sm font-semibold text-background transition hover:opacity-90 disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : isSignIn ? 'Sign in' : 'Create account'}
              </button>

              <p className="mt-4 text-center text-xs text-slate-500">
                {isSignIn ? (
                  <span>Demo credentials: <strong>admin@agencyhub.com / admin123</strong> (Admin) or <strong>northstar-studio@agency.com / northstar-studio123</strong> (Agency).</span>
                ) : (
                  <span>By registering, you agree to comply with our enterprise compliance policies and escrow regulations.</span>
                )}
              </p>
            </form>
          </Card>
        </div>
      </Container>
    </div>
  );
}

function PortalPage({ title, description, slug }: { title: string; description: string; slug: string }) {
  if (slug === '/portal/client' || slug === '/client') {
    return <ClientDashboardPage />;
  }
  if (slug === '/portal/agency' || slug === '/agency') {
    return <AgencyDashboardPage />;
  }
  if (slug === '/portal/admin' || slug === '/admin') {
    return <AdminDashboardPage />;
  }

  return (
    <div>
      <PageHero eyebrow="Portal" title={title} description={description} primaryHref="/directory" primaryLabel="Open directory" secondaryHref="/payments" secondaryLabel="View escrow" />
      <Container className="pt-8">
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <Card className="p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">{formatSlug(slug.split('/').pop() ?? slug)}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Operations snapshot</h2>
              </div>
              <Badge>Live</Badge>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {dashboardHighlights.map((item) => (
                <StatCard key={item.label} {...item} />
              ))}
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-center gap-2 font-semibold"><KanbanSquare className="h-4 w-4 text-brand-600" /> Tasks</div>
                <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                  {['Brief approval', 'Milestone QA', 'Invoice review', 'Proposal follow-up'].map((item) => (
                    <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-2 font-semibold"><ChartColumnBig className="h-4 w-4 text-brand-600" /> Activity</div>
                <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                  {activityFeed.map((item) => (
                    <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
                  ))}
                </div>
              </Card>
            </div>
          </Card>
          <Card className="p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Core modules</p>
            <div className="mt-5 grid gap-3">
              {['Agency verification', 'Portfolio builder', 'Wallets', 'Subscriptions', 'Reviews', 'Disputes', 'Audit logs'].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm font-medium">
                  <span>{item}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

function LegalPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="Legal" title={title} description={description} primaryHref="/contact" primaryLabel="Contact legal" secondaryHref="/security" secondaryLabel="Security" />
      <Container className="pt-8">
        <Card className="p-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {['Data collection', 'Usage rights', 'Security', 'Retention', 'Cross-border transfers', 'User controls'].map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-muted/50 p-5">
                <p className="font-semibold tracking-tight">{item}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Policy-ready legal copy and disclosure blocks live here for production deployment.</p>
              </div>
            ))}
          </div>
        </Card>
      </Container>
    </div>
  );
}

function FaqPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="FAQ" title={title} description={description} primaryHref="/contact" primaryLabel="Need help?" secondaryHref="/pricing" secondaryLabel="See plans" />
      <Container className="pt-8">
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-3xl border border-border bg-card/80 p-6 shadow-soft text-foreground">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold tracking-tight">
                <span>{faq.question}</span>
                <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </div>
  );
}

function CareersPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="Careers" title={title} description={description} primaryHref="/contact" primaryLabel="Recruiting" secondaryHref="/about" secondaryLabel="Our mission" />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {careers.map((role) => (
            <Card key={role.title} className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold tracking-tight text-foreground">{role.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{role.team}</p>
                </div>
                <Badge>{role.type}</Badge>
              </div>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{role.location}</p>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}

function ContactFormPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="Contact" title={title} description={description} primaryHref="mailto:hello@agencyhub.example" primaryLabel="Email us" secondaryHref="/faq" secondaryLabel="Read FAQ" />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="p-8">
            <div className="grid gap-4 md:grid-cols-2">
              {['Name', 'Work email', 'Company', 'Budget'].map((field) => (
                <label key={field} className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {field}
                  <input className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" placeholder={field} />
                </label>
              ))}
              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 md:col-span-2">
                Message
                <textarea className="min-h-40 rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" placeholder="Tell us what you are building" />
              </label>
            </div>
            <button type="button" className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:opacity-90">
              Send request
            </button>
          </Card>
          <Card className="p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Contact channels</p>
            <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              {['Sales', 'Partnerships', 'Support', 'Trust & safety', 'Press'].map((item) => (
                <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

function ContentPage({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <PageHero eyebrow="About" title={title} description={description} primaryHref="/directory" primaryLabel="Browse agencies" secondaryHref="/pricing" secondaryLabel="Pricing" />
      <Container className="pt-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">Built to raise the standard for agency marketplaces.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              AgencyHub is designed for buyers who need accountable teams and agencies that want serious, high-value demand. The product combines verification, governance, and delivery workflows so both sides can work confidently.
            </p>
          </Card>
          <Card className="p-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">Why agency-only matters</h2>
            <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              {securityControls.map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}

function ModulePage({ title, description }: { title: string; description: string }) {
  const moduleCards = [
    { title: 'Discovery', description: 'Search, categories, featured agencies, and AI recommendations.', icon: <SearchIcon className="h-5 w-5" /> },
    { title: 'Collaboration', description: 'Chat, file sharing, calendar events, and project execution.', icon: <MessageSquare className="h-5 w-5" /> },
    { title: 'Delivery', description: 'Tasks, milestones, boards, reports, and team assignments.', icon: <BriefcaseBusiness className="h-5 w-5" /> },
    { title: 'Payments', description: 'Escrow, wallets, disputes, invoices, and withdrawals.', icon: <Wallet className="h-5 w-5" /> },
    { title: 'Governance', description: 'Verification, roles, permissions, and audit logs.', icon: <ShieldCheck className="h-5 w-5" /> },
    { title: 'Analytics', description: 'Conversion, revenue, delivery health, and platform performance.', icon: <ChartColumnBig className="h-5 w-5" /> },
  ];

  return (
    <div>
      <PageHero eyebrow={title} title={title} description={description} primaryHref="/directory" primaryLabel="Open marketplace" secondaryHref="/security" secondaryLabel="Security" />
      <Container className="pt-8">
        <FeatureGrid items={moduleCards} />
      </Container>
    </div>
  );
}

export function PageRenderer({ route, slug }: { route: RouteDefinition; slug: string[] }) {
  const hero = pageHero(route, slug);

  switch (route.template) {
    case 'home':
      return <HomePage />;
    case 'directory':
      return <DirectoryPage title={hero.title} description={hero.description} />;
    case 'search':
      return <SearchPage title={hero.title} description={hero.description} />;
    case 'pricing':
      return <PricingPage title={hero.title} description={hero.description} />;
    case 'blog-index':
      return <BlogIndexPage title={hero.title} description={hero.description} />;
    case 'blog-detail':
      return <DetailPage kind="blog" slug={routeSlug(slug)} title={hero.title} description={hero.description} />;
    case 'profile':
      return <DetailPage kind="agency" slug={routeSlug(slug)} title={hero.title} description={hero.description} />;
    case 'service':
      return <DetailPage kind="service" slug={routeSlug(slug)} title={hero.title} description={hero.description} />;
    case 'auth':
      return <AuthPage routePath={route.path} title={hero.title} description={hero.description} />;
    case 'portal':
      return <PortalPage title={hero.title} description={hero.description} slug={route.path} />;
    case 'legal':
      return <LegalPage title={hero.title} description={hero.description} />;
    case 'faq':
      return <FaqPage title={hero.title} description={hero.description} />;
    case 'careers':
      return <CareersPage title={hero.title} description={hero.description} />;
    case 'form':
      return <ContactFormPage title={hero.title} description={hero.description} />;
    case 'content':
      return <ContentPage title={hero.title} description={hero.description} />;
    case 'module':
      return <ModulePage title={hero.title} description={hero.description} />;
    default:
      return <HomePage />;
  }
}
