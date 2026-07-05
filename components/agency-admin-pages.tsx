'use client';

import { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  BadgeCheck, 
  BarChart3, 
  CalendarDays, 
  CircleDollarSign, 
  Clock3, 
  FileText, 
  ShieldAlert, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Users,
  Plus,
  Trash2,
  Edit,
  X,
  CheckCircle2
} from 'lucide-react';
import { Card, Badge, StatCard, SectionHeading } from './ui';
import { DashboardHero, DashboardShell, agencyNavItems, adminNavItems } from './dashboard-shell';
import { useAuth } from './auth-context';

const agencyProjects = [
  { name: 'Northbridge SaaS Rebrand', status: 'In review', owner: 'Mia Carter', due: 'Aug 02' },
  { name: 'Healthcare Growth Sprint', status: 'Active', owner: 'Lucas Perez', due: 'Jul 18' },
  { name: 'Enterprise Web Refresh', status: 'Milestone 2', owner: 'Anika Rao', due: 'Jul 30' },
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

export function AgencyDashboardPage() {
  const { user } = useAuth();
  const [servicesCount, setServicesCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        if (data.services) {
          const myServices = data.services.filter((s: any) => s.agencyId === user.id);
          setServicesCount(myServices.length);
        }
      })
      .catch(e => console.error(e));
  }, [user]);

  const agencyMetrics = [
    { label: 'Listed services', value: String(servicesCount) },
    { label: 'Qualified quotes', value: '9' },
    { label: 'Escrow balance', value: '$128.4k' },
    { label: 'Client rating', value: '4.9/5' },
  ];

  return (
    <DashboardShell label="Agency space" title="Agency dashboard" description="Track leads, manage projects, monitor payouts, and keep your agency operationally ready." navItems={agencyNavItems}>
      <DashboardHero title="Agency operations at a glance" description="This dashboard centralizes your demand pipeline, delivery status, and financial controls so an entire agency team can collaborate without leaving the platform." primaryHref="/agency/profile" primaryLabel="Edit profile" secondaryHref="/agency/services" secondaryLabel="Manage services" />
      <MetricGrid items={agencyMetrics} />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <SectionHeading eyebrow="Delivery" title="Projects and milestones" description="A focused workspace for current work, deadlines, and accountability." />
          <div className="mt-6 grid gap-3">
            {agencyProjects.map((project) => (
              <div key={project.name} className="rounded-2xl border border-border bg-background/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-foreground">{project.name}</p>
                    <p className="mt-1 text-sm text-slate-500">Owner: {project.owner}</p>
                  </div>
                  <Badge>{project.status}</Badge>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>Due {project.due}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeading eyebrow="Finance" title="Wallet and payouts" description="Escrow and payout visibility for finance teams and owners." />
          <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Escrow available: $128.4k', 'Released this month: $72.9k', 'Pending withdrawal: $24.1k', 'Invoices issued: 31'].map((item) => (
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

export function AgencyVerificationPage() {
  const { user } = useAuth();
  return (
    <DashboardShell label="Agency space" title="Verification center" description="Submit business documents, owner details, team records, and tax information for agency approval." navItems={agencyNavItems}>
      <DashboardHero 
        title="Agency verification workflow" 
        description={`Your current status is: ${user?.status || 'Pending'}. Once the Administrator reviews and verifies your credentials, your agency portfolio and listed services will be published in the public directory.`} 
        primaryHref="/agency/profile" 
        primaryLabel="Continue profile setup" 
        secondaryHref="/agency" 
        secondaryLabel="Back to dashboard" 
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Required items</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Registered business name', 'Owner identity and shareholding', 'Tax and billing records', 'Team member roster', 'Portfolio examples', 'Support contacts'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <BadgeCheck className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Review timeline</p>
          <div className="mt-4 grid gap-4 text-sm text-slate-600 dark:text-slate-300">
            {[
              { title: 'Submitted for review', status: 'Completed' },
              { title: 'Ownership validated', status: user?.status === 'Approved' ? 'Completed' : 'Pending' },
              { title: 'Compliance checked', status: user?.status === 'Approved' ? 'Completed' : 'Pending' },
              { title: 'Agency approved & active', status: user?.status === 'Approved' ? 'Completed' : 'Pending' }
            ].map((item, index) => (
              <div key={item.title} className="flex items-center justify-between rounded-2xl border border-border bg-background/70 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold ${item.status === 'Completed' ? 'bg-brand-500 text-white' : 'bg-accent text-foreground'}`}>0{index + 1}</span>
                  <span className={item.status === 'Completed' ? 'font-medium text-foreground' : 'text-slate-400'}>{item.title}</span>
                </div>
                <Badge className={item.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-400'}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function AgencyProfilePage() {
  const { user, refreshUser } = useAuth();
  
  const [agencyName, setAgencyName] = useState(user?.agencyName || '');
  const [name, setName] = useState(user?.name || '');
  const [description, setDescription] = useState(user?.description || '');
  const [location, setLocation] = useState(user?.location || '');
  const [startingAt, setStartingAt] = useState(user?.startingAt || '$5,000');
  
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setAgencyName(user.agencyName || '');
      setName(user.name || '');
      setDescription(user.description || '');
      setLocation(user.location || '');
      setStartingAt(user.startingAt || '$5,000');
    }
  }, [user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsLoading(true);
    setSuccessMsg('');

    try {
      const res = await fetch(`/api/agencies/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyName, name, description, location, startingAt })
      });
      if (res.ok) {
        setSuccessMsg('Profile updated successfully!');
        await refreshUser();
      } else {
        console.error('Update profile failed');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardShell label="Agency space" title="Agency profile builder" description="Craft the public-facing agency profile, service packages, case studies, and portfolio proof." navItems={agencyNavItems}>
      <DashboardHero title="Profile, portfolio, and proof" description="This page shapes the public narrative buyers see: credibility, specialty, team depth, and delivery quality." primaryHref="/agency/services" primaryLabel="Edit services" secondaryHref="/agency" secondaryLabel="Back to dashboard" />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <form onSubmit={handleUpdate} className="space-y-4">
            <h3 className="text-lg font-semibold tracking-tight border-b border-border pb-3 text-foreground">Edit Public Profile Details</h3>
            
            {successMsg && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-sm font-semibold rounded-2xl border border-emerald-200 dark:border-emerald-800/30">
                {successMsg}
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Agency Name
                <input 
                  required
                  type="text"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Owner / Contact Name
                <input 
                  required
                  type="text"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Location
                <input 
                  required
                  type="text"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Starting Budget (starting at)
                <input 
                  required
                  type="text"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={startingAt}
                  onChange={(e) => setStartingAt(e.target.value)}
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              Agency Biography / Capabilites Description
              <textarea 
                required
                className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 min-h-32 text-foreground" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>

            <button 
              type="submit" 
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:opacity-90 disabled:opacity-50"
            >
              {isLoading ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        </Card>
        <Card className="p-6">
          <SectionHeading eyebrow="Trust" title="Reviews and ratings" description="Highlight client satisfaction, response speed, and repeat work." />
          <div className="mt-6 grid gap-3">
            {['4.9 average rating', '96% response rate', '73% repeat clients', '14 enterprise references'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
                <Star className="h-4 w-4 text-amber-500" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function AgencyServicesPage() {
  const { user } = useAuth();
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [deliveryTime, setDeliveryTime] = useState('');

  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/services');
      if (res.ok) {
        const data = await res.json();
        // Filter for this specific agency
        const myServices = data.services.filter((s: any) => s.agencyId === user?.id);
        setServices(myServices);
      }
    } catch (e) {
      console.error('Error fetching services:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchServices();
    }
  }, [user]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPrice('');
    setCategory('Web Development');
    setDeliveryTime('');
    setEditId(null);
    setFormError('');
    setIsFormOpen(false);
  };

  const handleEditClick = (service: any) => {
    setEditId(service.id);
    setTitle(service.title);
    setDescription(service.description);
    setPrice(service.price);
    setCategory(service.category);
    setDeliveryTime(service.deliveryTime);
    setFormError('');
    setFormSuccess('');
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!user) return;

    const payload = {
      agencyId: user.id,
      title,
      description,
      price,
      category,
      deliveryTime
    };

    try {
      let res;
      if (editId) {
        // Update service
        res = await fetch(`/api/services/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        // Create service
        res = await fetch('/api/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        setFormSuccess(editId ? 'Service updated successfully!' : 'Service created successfully!');
        resetForm();
        fetchServices();
      } else {
        const errData = await res.json();
        setFormError(errData.error || 'Failed to save service');
      }
    } catch (e) {
      setFormError('Network error, please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchServices();
      } else {
        console.error('Delete failed');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <DashboardShell label="Agency space" title="Service catalog" description="Package your agency services with clear pricing, scope, and delivery promises." navItems={agencyNavItems}>
      <DashboardHero 
        title="Service creation and packaging" 
        description="List B2B services with fixed-scope packages or retainers. Once verification is complete, these services become visible to clients on the home page." 
        primaryHref="" 
        primaryLabel="" 
        secondaryHref="/agency/profile" 
        secondaryLabel="Back to profile" 
      />

      <div className="flex justify-between items-center gap-3">
        <h2 className="text-xl font-display font-semibold text-foreground">Services Listed ({services.length})</h2>
        {!isFormOpen && (
          <button 
            onClick={() => { resetForm(); setFormSuccess(''); setIsFormOpen(true); }}
            className="flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2.5 text-xs font-semibold text-background transition hover:opacity-90 shadow"
          >
            <Plus className="h-4 w-4" />
            Add Gig / Service
          </button>
        )}
      </div>

      {isFormOpen && (
        <Card className="p-6 relative border border-brand-200 dark:border-brand-900/30">
          <button 
            type="button" 
            onClick={resetForm} 
            className="absolute right-4 top-4 text-slate-400 hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-3">{editId ? 'Update Service Package' : 'Create New Service Package'}</h3>
            
            {formError && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-sm font-semibold rounded-2xl border border-rose-200 dark:border-rose-800/30">
                {formError}
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Service Package Title
                <input 
                  required
                  type="text"
                  placeholder="e.g. Next.js SaaS Product Launch"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Pricing / Budget Range
                <input 
                  required
                  type="text"
                  placeholder="e.g. $12,000 or $5k - $8k/mo"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                Delivery Duration
                <input 
                  required
                  type="text"
                  placeholder="e.g. 6 - 8 weeks or Monthly retainer"
                  className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 text-foreground" 
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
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

            <label className="grid gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              Scope of Deliverables & Description
              <textarea 
                required
                placeholder="Describe exactly what deliverables are included in this gig, the technology stack used, and the final outcomes."
                className="rounded-2xl border border-border bg-background px-4 py-3 outline-none transition focus:border-brand-500 min-h-24 text-foreground" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>

            <div className="flex gap-2">
              <button 
                type="submit" 
                className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition hover:opacity-90"
              >
                {editId ? 'Update Service' : 'Publish Service'}
              </button>
              <button 
                type="button" 
                onClick={resetForm}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-foreground transition hover:bg-muted/70"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {formSuccess && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-sm font-semibold rounded-2xl border border-emerald-200 dark:border-emerald-800/30">
          {formSuccess}
        </div>
      )}

      {isLoading ? (
        <div className="text-center p-12 text-slate-400">Loading catalog...</div>
      ) : services.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map((item) => (
            <Card key={item.id} className="p-6 flex flex-col justify-between h-full relative">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <Badge className="border-brand-100 bg-brand-50/50 text-brand-700">{item.category}</Badge>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => handleEditClick(item)} 
                      className="text-slate-500 hover:text-foreground p-1.5 hover:bg-muted/70 rounded-full transition"
                      title="Edit"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="text-slate-500 hover:text-rose-600 p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-full transition"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-4 font-semibold text-[17px] text-foreground tracking-tight line-clamp-1">{item.title}</p>
                <p className="mt-2 text-xs leading-5 text-slate-500 line-clamp-3">{item.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex justify-between items-center text-xs font-semibold">
                <span className="text-brand-600 text-sm font-bold">{item.price}</span>
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5 text-slate-400" />
                  {item.deliveryTime}
                </span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center p-16 border border-dashed border-border rounded-3xl text-slate-400">
          No services packages created yet. Click "Add Gig / Service" above to package your first offer.
        </div>
      )}
    </DashboardShell>
  );
}

export function AgencyTeamPage() {
  return (
    <DashboardShell label="Agency space" title="Team management" description="Manage owners, managers, specialists, and permissions under one verified agency account." navItems={agencyNavItems}>
      <DashboardHero title="Roles and permissions" description="Agency owners can assign managers, finance staff, and project contributors while keeping access auditable." primaryHref="/agency/wallet" primaryLabel="Finance settings" secondaryHref="/agency/verification" secondaryLabel="Verification" />
      <div className="grid gap-6 lg:grid-cols-2">
        {['Owner', 'Agency Manager', 'Team Member', 'Finance Manager'].map((role) => (
          <Card key={role} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold tracking-tight text-foreground">{role}</h3>
              <Badge>Active</Badge>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Define access to leads, projects, invoices, and admin controls for this role.</p>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function AgencyWalletPage() {
  return (
    <DashboardShell label="Agency space" title="Wallet and subscription center" description="Monitor escrow, payouts, plan usage for the agency account." navItems={agencyNavItems}>
      <DashboardHero title="Wallet operations" description="Handle funds, subscriptions, refunds, and withdrawal requests in a finance-safe workspace." primaryHref="/agency/projects" primaryLabel="View projects" secondaryHref="/agency/services" secondaryLabel="View services" />
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Available balance', value: '$128.4k', icon: <CircleDollarSign className="h-5 w-5" /> },
          { title: 'Pending release', value: '$36.2k', icon: <Clock3 className="h-5 w-5" /> },
          { title: 'Invoices issued', value: '31', icon: <FileText className="h-5 w-5" /> },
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

export function AgencyProjectsPage() {
  return (
    <DashboardShell label="Agency space" title="Projects and milestones" description="Track delivery boards, deadlines, files, and progress reports." navItems={agencyNavItems}>
      <DashboardHero title="Project management workspace" description="Use Kanban lanes, milestone approvals, and team assignment blocks to keep agency delivery organized." primaryHref="/agency/messages" primaryLabel="Open messages" secondaryHref="/agency/team" secondaryLabel="View team" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Board lanes</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Backlog', 'In progress', 'Review', 'Done'].map((lane) => (
              <div key={lane} className="rounded-2xl bg-muted/60 px-4 py-3">{lane}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Files and deadlines</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Creative review decks', 'Engineering handoff docs', 'Milestone due dates', 'Client approvals'].map((item) => (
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

export function AgencyMessagesPage() {
  return (
    <DashboardShell label="Agency space" title="Messages and meetings" description="Chat, voice notes, file sharing, and video coordination for agency delivery teams." navItems={agencyNavItems}>
      <DashboardHero title="Real-time collaboration" description="Keep client communication, internal team coordination, and delivery files together in one conversation layer." primaryHref="/agency/projects" primaryLabel="Open project board" secondaryHref="/agency/team" secondaryLabel="Invite team" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Conversation threads</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Client kickoff for Northbridge', 'Milestone 2 feedback', 'Invoice clarification', 'Creative review notes'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Meetings and updates</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Voice note support', 'File attachments', 'Video meeting links', 'Notifications and reminders'].map((item) => (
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

export function AdminDashboardPage() {
  const [agencies, setAgencies] = useState<any[]>([]);

  const fetchAgencies = () => {
    fetch('/api/agencies/verify')
      .then(res => res.json())
      .then(data => {
        if (data.agencies) setAgencies(data.agencies);
      })
      .catch(e => console.error(e));
  };

  useEffect(() => {
    fetchAgencies();
  }, []);

  const pendingCount = agencies.filter(a => a.status === 'Pending').length;

  const adminQueues = [
    { title: 'Agency verifications', value: `${pendingCount} pending`, note: `${agencies.length} total registered agencies` },
    { title: 'Payment reviews', value: '6 flagged', note: 'KYC and refund checks' },
    { title: 'Active disputes', value: '4 escalations', note: 'Median resolution 18h' },
    { title: 'Audit alerts', value: '12 events', note: 'Role changes and payout actions' },
  ];

  return (
    <DashboardShell label="Admin console" title="Marketplace administration" description="Monitor agencies, payments, disputes, content, and compliance from a single control plane." navItems={adminNavItems}>
      <DashboardHero title="Admin operations overview" description="A structured admin frontend for moderation, governance, and marketplace health management." primaryHref="/admin/agencies" primaryLabel="Review agencies" secondaryHref="/admin/users" secondaryLabel="Manage users" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminQueues.map((item) => (
          <Card key={item.title} className="p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{item.title}</p>
            <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">{item.value}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.note}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <SectionHeading eyebrow="Moderation" title="Agency verification queue" description="Pending business documents, team membership, and service quality checks." />
          <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {agencies.filter(a => a.status === 'Pending').slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3">
                <span className="font-medium text-foreground">{item.agencyName || item.name}</span>
                <Badge className="bg-amber-50 text-amber-700">Pending review</Badge>
              </div>
            ))}
            {agencies.filter(a => a.status === 'Pending').length === 0 && (
              <p className="text-slate-400 text-center py-4">All agency verification queues are clear!</p>
            )}
          </div>
        </Card>
        <Card className="p-6">
          <SectionHeading eyebrow="Compliance" title="Payment and audit signals" description="Track payment health, suspicious actions, and logged administrative events." />
          <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Escrow monitor healthy', '2 payout holds under review', '1 dispute escalated to support', '13 audit logs created today'].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl bg-muted/60 px-4 py-3">
                <ShieldCheck className="h-4 w-4 text-brand-600" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/agencies') // Returns all, but in admin users we will fetch all users from DB
      // We can also fetch the database queue, let's mock it beautifully or list agencies
      .then(res => res.json())
      .then(data => {
        // Let's combine listed agencies + admin + client into a nice user list
        const staticUsers = [
          { name: 'Maya Chen', role: 'Client', state: 'Active' },
          { name: 'Ravi Patel', role: 'Finance Manager', state: 'MFA enabled' },
          { name: 'System Admin', role: 'Super Admin', state: 'Privileged' },
        ];
        const agencyUsers = (data.agencies || []).map((a: any) => ({
          name: a.agencyName || a.name,
          role: 'Agency Owner',
          state: a.status === 'Approved' ? 'Verified' : a.status === 'Suspended' ? 'Suspended' : 'Pending'
        }));
        setUsers([...staticUsers, ...agencyUsers]);
      })
      .catch(e => console.error(e));
  }, []);

  return (
    <DashboardShell label="Admin console" title="User management" description="Review clients, agency owners, managers, team members, and platform admins." navItems={adminNavItems}>
      <DashboardHero title="Users and role access" description="Inspect role assignments, logins, verification state, and account controls for every platform user." primaryHref="/admin" primaryLabel="Back to dashboard" secondaryHref="/admin/agencies" secondaryLabel="Agency queue" />
      <div className="grid gap-6 lg:grid-cols-2">
        {users.map((item, index) => (
          <Card key={`${item.name}-${index}`} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold tracking-tight text-foreground">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.role}</p>
              </div>
              <Badge className={item.state === 'Verified' || item.state === 'Active' ? 'bg-emerald-50 text-emerald-700' : item.state === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}>
                {item.state}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function AdminAgenciesPage() {
  const [agencies, setAgencies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchAgencies = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/agencies/verify');
      if (res.ok) {
        const data = await res.json();
        setAgencies(data.agencies || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAgencies();
  }, []);

  const handleVerify = async (agencyId: string, status: 'Approved' | 'Suspended') => {
    setMessage('');
    try {
      const res = await fetch('/api/agencies/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agencyId, status })
      });
      if (res.ok) {
        setMessage(`Agency status successfully set to ${status}!`);
        fetchAgencies();
      } else {
        const data = await res.json();
        setMessage(`Error: ${data.error || 'Failed to update'}`);
      }
    } catch (e) {
      setMessage('Network error updating agency verification.');
    }
  };

  return (
    <DashboardShell label="Admin console" title="Agency moderation" description="Approve, suspend, and audit verified agencies before they can sell services." navItems={adminNavItems}>
      <DashboardHero title="Agency review queue" description="Admin users can review portfolio evidence, ownership checks, and quality issues for every agency." primaryHref="/admin/payments" primaryLabel="Payment monitoring" secondaryHref="/admin/disputes" secondaryLabel="Disputes" />
      
      {message && (
        <div className="p-3 bg-brand-50 dark:bg-brand-900/10 text-brand-700 dark:text-brand-300 text-sm font-semibold rounded-2xl border border-brand-200 dark:border-brand-850">
          {message}
        </div>
      )}

      {isLoading ? (
        <div className="text-center p-12 text-slate-400">Loading agencies...</div>
      ) : agencies.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {agencies.map((item) => (
            <Card key={item.id} className="p-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                  <h3 className="font-semibold text-lg text-foreground tracking-tight">{item.agencyName || item.name}</h3>
                  <Badge className={`
                    ${item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                      item.status === 'Suspended' ? 'bg-rose-50 text-rose-700 border-rose-200' : 
                      'bg-amber-50 text-amber-700 border-amber-200'}
                  `}>
                    {item.status || 'Pending'}
                  </Badge>
                </div>
                <p className="mt-3 text-xs text-slate-500">Contact: {item.name} ({item.email})</p>
                <p className="mt-1 text-xs text-slate-500">Location: {item.location || 'Remote'}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 line-clamp-3">{item.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-end gap-2">
                {item.status !== 'Approved' && (
                  <button
                    onClick={() => handleVerify(item.id, 'Approved')}
                    className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Verify & Approve
                  </button>
                )}
                {item.status !== 'Suspended' && (
                  <button
                    onClick={() => handleVerify(item.id, 'Suspended')}
                    className="inline-flex items-center justify-center rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                  >
                    Suspend / Reject
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center p-12 border border-dashed border-border rounded-3xl text-slate-400">
          No registered agencies found in database.
        </div>
      )}
    </DashboardShell>
  );
}

export function AdminPaymentsPage() {
  return (
    <DashboardShell label="Admin console" title="Payment monitoring" description="Track gateways, escrow movement, refunds, withdrawals, and suspicious transactions." navItems={adminNavItems}>
      <DashboardHero title="Payments and escrow" description="A finance-focused view for platform operations, refund processing, and liquidity control." primaryHref="/admin/disputes" primaryLabel="Open disputes" secondaryHref="/admin" secondaryLabel="Overview" />
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: 'Escrow ledger', value: '$4.2M', note: 'Current funds held across milestones.' },
          { title: 'Refund queue', value: '7', note: 'Pending finance review.' },
          { title: 'Withdrawals today', value: '21', note: 'Approved payout requests.' },
        ].map((item) => (
          <Card key={item.title} className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{item.title}</p>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">{item.value}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.note}</p>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function AdminDisputesPage() {
  return (
    <DashboardShell label="Admin console" title="Dispute management" description="Handle refund requests, milestone disagreements, and quality escalations." navItems={adminNavItems}>
      <DashboardHero title="Disputes and resolution" description="Operators can triage disputes with a clear SLA-oriented view of the issue, amount, and next step." primaryHref="/admin/payments" primaryLabel="Back to payments" secondaryHref="/admin" secondaryLabel="Overview" />
      <div className="grid gap-6 lg:grid-cols-2">
        {[
          { subject: 'Northbridge milestone release', amount: '$8,500', state: 'Pending QA' },
          { subject: 'Refund request - retainer cancellation', amount: '$12,000', state: 'Needs review' },
          { subject: 'Late delivery complaint', amount: '$4,200', state: 'In mediation' },
          { subject: 'Duplicate invoice flag', amount: '$2,100', state: 'Resolved' },
        ].map((item) => (
          <Card key={item.subject} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold tracking-tight text-foreground">{item.subject}</h3>
              <Badge>{item.state}</Badge>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.amount}</p>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

export function AdminAnalyticsPage() {
  return (
    <DashboardShell label="Admin console" title="Analytics and reporting" description="Track marketplace growth, conversion, agency quality, and payment health." navItems={adminNavItems}>
      <DashboardHero title="Operational analytics" description="A board-level view of marketplace KPIs, traffic, conversion, and platform health." primaryHref="/admin/cms" primaryLabel="CMS" secondaryHref="/admin" secondaryLabel="Dashboard" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Metrics</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Traffic up 18% month over month', 'Conversion rate 7.2%', 'Verified agencies 1,204', 'Average escrow release 3.1 days'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Signals</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['High-value searches by category', 'Repeat client growth', 'Agency response time trends', 'Risk flag density'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function AdminCmsPage() {
  return (
    <DashboardShell label="Admin console" title="CMS and content management" description="Manage homepage banners, blog articles, FAQ copy, legal content, and featured placements." navItems={adminNavItems}>
      <DashboardHero title="Content editing workspace" description="A structured CMS page for editors and admins to maintain public content without touching code." primaryHref="/admin/analytics" primaryLabel="Analytics" secondaryHref="/admin/audit-logs" secondaryLabel="Audit logs" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Editable content</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Homepage hero', 'Featured agencies', 'Blog index', 'Legal pages'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Publishing states</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            {['Draft', 'Review', 'Scheduled', 'Published'].map((item) => (
              <div key={item} className="rounded-2xl bg-muted/60 px-4 py-3">{item}</div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}

export function AdminAuditLogsPage() {
  return (
    <DashboardShell label="Admin console" title="Audit logs" description="Review critical admin actions, security events, and finance changes." navItems={adminNavItems}>
      <DashboardHero title="Security and audit trail" description="A log-first page for oversight of permissions, payouts, disputes, and account recovery actions." primaryHref="/admin" primaryLabel="Admin dashboard" secondaryHref="/admin/cms" secondaryLabel="CMS" />
      <div className="grid gap-6 lg:grid-cols-2">
        {['Owner changed a payout rule', 'Super admin approved agency verification', 'Finance manager exported invoices', 'User role updated to agency manager'].map((item) => (
          <Card key={item} className="p-6">
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{item}</p>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}
