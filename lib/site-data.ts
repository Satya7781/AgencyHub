export const brand = {
  name: 'AgencyHub',
  tagline: 'The agency-only marketplace for enterprise buyers and verified teams.',
};

export const primaryNav = [
  { href: '/categories', label: 'Categories' },
  { href: '/directory', label: 'Directory' },
  { href: '/search', label: 'Search' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
];

export const secondaryNav = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
  { href: '/careers', label: 'Careers' },
  { href: '/legal/privacy', label: 'Legal' },
];

export const featuredStats = [
  { label: 'Verified agencies', value: '1,200+' },
  { label: 'Enterprise clients', value: '480+' },
  { label: 'Avg. time to shortlist', value: '18 min' },
  { label: 'SLA-backed projects', value: '99.9%' },
];

export const categories = [
  'Brand Strategy',
  'Performance Marketing',
  'Product Design',
  'Web Development',
  'Mobile Apps',
  'AI Automation',
  'SEO & Content',
  'Security & Compliance',
];

export const featuredAgencies = [
  {
    name: 'Northstar Studio',
    category: 'Brand Strategy',
    location: 'London, UK',
    badge: 'Top Rated',
    rating: 4.9,
    projects: 214,
    startingAt: '$8,500',
    description: 'Fractional brand and product teams for growth-stage SaaS and professional services brands.',
  },
  {
    name: 'Signal Forge',
    category: 'Performance Marketing',
    location: 'New York, US',
    badge: 'Verified Agency',
    rating: 4.8,
    projects: 169,
    startingAt: '$6,000',
    description: 'Paid acquisition, lifecycle automation, and analytics programs tuned for B2B revenue.',
  },
  {
    name: 'Axiom Works',
    category: 'Web Development',
    location: 'Berlin, DE',
    badge: 'Enterprise Ready',
    rating: 5.0,
    projects: 91,
    startingAt: '$12,000',
    description: 'Composable commerce, internal tooling, and high-performance Next.js delivery teams.',
  },
  {
    name: 'Atlas AI Lab',
    category: 'AI Automation',
    location: 'Toronto, CA',
    badge: 'AI Specialist',
    rating: 4.9,
    projects: 73,
    startingAt: '$10,000',
    description: 'Prompt ops, copilots, workflow agents, and private AI systems with governance built in.',
  },
];

export const featuredServices = [
  {
    title: 'Fractional growth squad',
    agency: 'Signal Forge',
    budget: '$4k - $15k',
    delivery: 'Monthly retainer',
  },
  {
    title: 'Enterprise landing system',
    agency: 'Axiom Works',
    budget: '$18k - $42k',
    delivery: '6 - 10 weeks',
  },
  {
    title: 'AI support copilots',
    agency: 'Atlas AI Lab',
    budget: '$9k - $24k',
    delivery: 'Pilot + rollout',
  },
];

export const marketplaceModules = [
  {
    title: 'Agency verification',
    description: 'KYC, owner verification, tax validation, and portfolio review before any listing goes live.',
  },
  {
    title: 'Projects and proposals',
    description: 'Upwork-style brief intake, scoped proposals, milestones, and award flows for teams.',
  },
  {
    title: 'Escrow and wallets',
    description: 'Milestone-based escrow, instant ledger views, withdrawals, refunds, and dispute handling.',
  },
  {
    title: 'Real-time communication',
    description: 'Chat, voice notes, files, video meetings, notifications, and threaded updates.',
  },
  {
    title: 'AI recommendations',
    description: 'Model-assisted shortlist generation, pricing suggestions, and risk prediction.',
  },
  {
    title: 'Admin governance',
    description: 'Audit trails, commission controls, CMS editing, moderation, and payment monitoring.',
  },
];

export const processSteps = [
  {
    title: 'Discover trusted agencies',
    description: 'Search by category, budget, geography, case studies, verification, and delivery model.',
  },
  {
    title: 'Scope with confidence',
    description: 'Request proposals, compare milestones, review team composition, and estimate timelines.',
  },
  {
    title: 'Fund securely',
    description: 'Move money into escrow, approve milestones, and release funds only after acceptance.',
  },
  {
    title: 'Track delivery',
    description: 'Monitor tasks, deadlines, files, meetings, reviews, invoices, and completion reports.',
  },
];

export const testimonials = [
  {
    quote: 'AgencyHub gave us an enterprise-safe way to source full teams instead of juggling individual freelancers.',
    author: 'VP, Digital Transformation',
    company: 'Helio Health',
  },
  {
    quote: 'The verification flow and wallet model make it easy to control risk without slowing down procurement.',
    author: 'Director of Procurement',
    company: 'NorthBridge Capital',
  },
  {
    quote: 'The AI shortlist cut our sourcing time by more than half while keeping quality standards high.',
    author: 'Head of Marketing',
    company: 'Mira Logistics',
  },
];

export const faqs = [
  {
    question: 'Why is AgencyHub agency-only?',
    answer: 'Every provider must be a verified agency with at least one owner so clients can contract with accountable teams, not solo freelancers.',
  },
  {
    question: 'How are agencies verified?',
    answer: 'We validate business identity, ownership, tax data, legal documents, team membership, and portfolio evidence before activation.',
  },
  {
    question: 'Can clients hire agencies directly?',
    answer: 'Yes. Clients can request quotes, review proposals, negotiate milestones, and award work through escrow-backed contracts.',
  },
  {
    question: 'Does AgencyHub support enterprise controls?',
    answer: 'Yes. RBAC, audit trails, SSO-ready flows, invoice exports, policy controls, and admin monitoring are designed for procurement teams.',
  },
];

export const pricingPlans = [
  {
    name: 'Launch',
    price: '$0',
    description: 'For agencies getting verified and ready to sell.',
    features: ['Profile, portfolio, and service listings', 'Basic messaging and quote requests', 'Agency verification submission'],
  },
  {
    name: 'Growth',
    price: '$249/mo',
    description: 'For active agencies winning and delivering work.',
    features: ['Team permissions', 'Project boards', 'Escrow and invoices', 'Analytics and reviews'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For multi-team agencies and platform buyers.',
    features: ['SSO, audit exports, and SLA support', 'Advanced governance', 'Dedicated account management'],
  },
];

export const blogPosts = [
  {
    slug: 'agency-verification-at-scale',
    title: 'How verified agency marketplaces reduce delivery risk',
    category: 'Operations',
    date: 'Jul 2026',
    excerpt: 'A practical framework for balancing speed, accountability, and enterprise procurement controls.',
  },
  {
    slug: 'ai-shortlisting-for-b2b-marketplaces',
    title: 'Designing AI shortlisting that buyers can trust',
    category: 'AI',
    date: 'Jul 2026',
    excerpt: 'Explainability, confidence, and policy guardrails are the difference between novelty and adoption.',
  },
  {
    slug: 'escrow-and-milestone-best-practices',
    title: 'Milestone escrow patterns for agency projects',
    category: 'Payments',
    date: 'Jun 2026',
    excerpt: 'Escrow should protect both sides while keeping milestone release decisions simple and auditable.',
  },
];

export const careers = [
  {
    title: 'Senior Product Designer',
    team: 'Product',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Platform Engineer',
    team: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Trust & Safety Lead',
    team: 'Operations',
    location: 'New York, US',
    type: 'Hybrid',
  },
  {
    title: 'AI Solutions Architect',
    team: 'AI',
    location: 'Remote',
    type: 'Full-time',
  },
];

export const securityControls = [
  'JWT + OAuth2 session flows',
  'Role-based access control',
  'TLS everywhere and encrypted storage',
  'File validation and malware scanning',
  'Audit trails and administrative logging',
  'Fraud detection and escalation rules',
];

export const dashboardHighlights = [
  { label: 'Open proposals', value: '14' },
  { label: 'Milestones in escrow', value: '$86.4k' },
  { label: 'Tasks due today', value: '7' },
  { label: 'Average response time', value: '22m' },
];

export const activityFeed = [
  'New agency verification submitted by Northstar Studio.',
  'Milestone 2 approved for Enterprise Landing System.',
  'Payment held in escrow awaiting QA sign-off.',
  'AI shortlisting completed for a healthcare brief.',
];
