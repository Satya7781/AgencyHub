import { blogPosts } from './site-data';

export type RouteTemplate =
  | 'home'
  | 'directory'
  | 'search'
  | 'pricing'
  | 'blog-index'
  | 'blog-detail'
  | 'profile'
  | 'service'
  | 'auth'
  | 'portal'
  | 'legal'
  | 'faq'
  | 'careers'
  | 'form'
  | 'content'
  | 'module';

export type RouteDefinition = {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  template: RouteTemplate;
  staticPaths?: string[][];
};

export const routeDefinitions: RouteDefinition[] = [
  {
    path: '/',
    title: 'AgencyHub',
    eyebrow: 'Agency-only marketplace',
    description: 'Premium B2B marketplace where verified agencies win, deliver, and scale.',
    template: 'home',
  },
  {
    path: '/categories',
    title: 'Categories',
    eyebrow: 'Browse capabilities',
    description: 'Explore high-intent categories for strategy, design, engineering, marketing, and AI.',
    template: 'directory',
  },
  {
    path: '/directory',
    title: 'Agency Directory',
    eyebrow: 'Verified agencies',
    description: 'Search a curated directory of verified agencies with portfolios, ratings, and pricing.',
    template: 'directory',
  },
  {
    path: '/search',
    title: 'Search',
    eyebrow: 'Find the right team',
    description: 'Filter by budget, ratings, location, category, and verification state.',
    template: 'search',
  },
  {
    path: '/marketplace',
    title: 'Marketplace',
    eyebrow: 'Services and projects',
    description: 'Fiverr-style services plus Upwork-style briefs, proposals, and AI matching.',
    template: 'module',
  },
  {
    path: '/projects',
    title: 'Projects',
    eyebrow: 'Delivery workspace',
    description: 'Manage work with Kanban boards, tasks, deadlines, files, and progress reports.',
    template: 'module',
  },
  {
    path: '/messages',
    title: 'Communication',
    eyebrow: 'Stay in sync',
    description: 'Real-time chat, voice notes, file sharing, video meetings, and notifications.',
    template: 'module',
  },
  {
    path: '/payments',
    title: 'Escrow & Payments',
    eyebrow: 'Money movement',
    description: 'Wallets, milestone escrow, refunds, disputes, invoices, and withdrawals.',
    template: 'module',
  },
  {
    path: '/ai',
    title: 'AI Features',
    eyebrow: 'Smart automation',
    description: 'Proposal generation, service copy, matching, risk prediction, and pricing suggestions.',
    template: 'module',
  },
  {
    path: '/security',
    title: 'Security',
    eyebrow: 'Trust layer',
    description: 'JWT, OAuth2, RBAC, encryption, file validation, fraud detection, and audit trails.',
    template: 'module',
  },
  {
    path: '/pricing',
    title: 'Pricing',
    eyebrow: 'Transparent plans',
    description: 'Plans built for agencies, buyers, and enterprise governance.',
    template: 'pricing',
  },
  {
    path: '/blog',
    title: 'Blog',
    eyebrow: 'Insights and playbooks',
    description: 'Guides on marketplace design, agency growth, and procurement-safe operations.',
    template: 'blog-index',
  },
  {
    path: '/blog/:slug',
    title: 'Blog Article',
    eyebrow: 'Article',
    description: 'Editorial content for growth, trust, and marketplace operations.',
    template: 'blog-detail',
    staticPaths: blogPosts.map((post) => ['blog', post.slug]),
  },
  {
    path: '/agencies/:slug',
    title: 'Agency Profile',
    eyebrow: 'Verified agency',
    description: 'Detailed agency profile, portfolio, services, team, reviews, and analytics.',
    template: 'profile',
    staticPaths: [['agencies', 'northstar-studio'], ['agencies', 'signal-forge'], ['agencies', 'axiom-works']],
  },
  {
    path: '/services/:slug',
    title: 'Service Page',
    eyebrow: 'Marketplace service',
    description: 'High-conversion service listing with pricing, deliverables, and outcomes.',
    template: 'service',
    staticPaths: [['services', 'enterprise-brand-sprint'], ['services', 'growth-squad-retainer']],
  },
  {
    path: '/about',
    title: 'About',
    eyebrow: 'Mission and trust',
    description: 'Why AgencyHub exists and how agency-only verification raises marketplace quality.',
    template: 'content',
  },
  {
    path: '/contact',
    title: 'Contact',
    eyebrow: 'Talk to the team',
    description: 'Reach sales, partnerships, support, or trust and safety.',
    template: 'form',
  },
  {
    path: '/faq',
    title: 'FAQ',
    eyebrow: 'Frequently asked questions',
    description: 'Answers on verification, hiring, payouts, and platform rules.',
    template: 'faq',
  },
  {
    path: '/careers',
    title: 'Careers',
    eyebrow: 'Join the team',
    description: 'Open roles for product, engineering, operations, and AI.',
    template: 'careers',
  },
  {
    path: '/auth/sign-in',
    title: 'Sign in',
    eyebrow: 'Authentication',
    description: 'Email, Google, GitHub, OTP, and two-factor authentication.',
    template: 'auth',
  },
  {
    path: '/auth/sign-up',
    title: 'Create account',
    eyebrow: 'Authentication',
    description: 'Register as a client or agency owner with role-aware onboarding.',
    template: 'auth',
  },
  {
    path: '/auth/otp',
    title: 'OTP verification',
    eyebrow: 'Authentication',
    description: 'Verify login with a time-bound one-time code.',
    template: 'auth',
  },
  {
    path: '/auth/two-factor',
    title: 'Two-factor auth',
    eyebrow: 'Authentication',
    description: 'Add an extra secure step for sensitive account actions.',
    template: 'auth',
  },
  {
    path: '/auth/recover',
    title: 'Password recovery',
    eyebrow: 'Authentication',
    description: 'Reset access using secure email recovery flows.',
    template: 'auth',
  },
  {
    path: '/portal/client',
    title: 'Client portal',
    eyebrow: 'Customer workspace',
    description: 'Hire agencies, track milestones, manage invoices, and review delivery progress.',
    template: 'portal',
  },
  {
    path: '/portal/agency',
    title: 'Agency portal',
    eyebrow: 'Delivery workspace',
    description: 'Manage leads, proposals, projects, wallets, and team performance.',
    template: 'portal',
  },
  {
    path: '/portal/admin',
    title: 'Admin panel',
    eyebrow: 'Platform operations',
    description: 'Moderate agencies, review disputes, manage categories, and monitor payments.',
    template: 'portal',
  },
  {
    path: '/client',
    title: 'Client dashboard',
    eyebrow: 'Customer workspace',
    description: 'Source talent, review proposals, release escrow, and coordinate with verified agencies.',
    template: 'portal',
  },
  {
    path: '/client/briefs',
    title: 'Sourcing briefs',
    eyebrow: 'Customer workspace',
    description: 'Define project parameters, set budgets, and send invites to verified agencies.',
    template: 'portal',
  },
  {
    path: '/client/proposals',
    title: 'Agency proposals',
    eyebrow: 'Customer workspace',
    description: 'Evaluate bids, compare estimates, and review agency match scores.',
    template: 'portal',
  },
  {
    path: '/client/projects',
    title: 'Active projects',
    eyebrow: 'Customer workspace',
    description: 'Track project boards, sign off milestones, and audit deliverables.',
    template: 'portal',
  },
  {
    path: '/client/wallet',
    title: 'Escrow & billing',
    eyebrow: 'Customer workspace',
    description: 'Manage credit cards, platform ledger, milestone payments, and deposit history.',
    template: 'portal',
  },
  {
    path: '/client/messages',
    title: 'Messages & chat',
    eyebrow: 'Customer workspace',
    description: 'Secure chat, video sessions, and meeting schedules with shortlisted agencies.',
    template: 'portal',
  },
  {
    path: '/legal/privacy',
    title: 'Privacy policy',
    eyebrow: 'Legal',
    description: 'How personal and business data is collected, used, stored, and protected.',
    template: 'legal',
  },
  {
    path: '/legal/terms',
    title: 'Terms of service',
    eyebrow: 'Legal',
    description: 'Marketplace rules, liabilities, and acceptable-use terms.',
    template: 'legal',
  },
  {
    path: '/legal/cookies',
    title: 'Cookie policy',
    eyebrow: 'Legal',
    description: 'Cookie categories, consent controls, and tracking preferences.',
    template: 'legal',
  },
  {
    path: '/legal/security',
    title: 'Security statement',
    eyebrow: 'Legal',
    description: 'Security controls, encryption, compliance, and incident management.',
    template: 'legal',
  },
  {
    path: '/architecture',
    title: 'Architecture',
    eyebrow: 'Platform overview',
    description: 'Frontend, backend, data, AI, and infrastructure blueprint.',
    template: 'module',
  },
  {
    path: '/database',
    title: 'Database',
    eyebrow: 'PostgreSQL design',
    description: 'Normalized schema coverage for marketplace, payments, projects, and messaging.',
    template: 'module',
  },
  {
    path: '/apis',
    title: 'APIs',
    eyebrow: 'REST and OpenAPI',
    description: 'Validated, paginated, filterable APIs for clients, agencies, admins, and systems.',
    template: 'module',
  },
  {
    path: '/deployment',
    title: 'Deployment',
    eyebrow: 'Production delivery',
    description: 'CI/CD, environments, observability, and release controls.',
    template: 'module',
  },
  {
    path: '/testing',
    title: 'Testing',
    eyebrow: 'Quality strategy',
    description: 'Unit, integration, e2e, security, and performance test coverage.',
    template: 'module',
  },
  {
    path: '/ui-ux',
    title: 'UI/UX',
    eyebrow: 'Design system',
    description: 'Responsive, accessible, premium interface patterns for the marketplace.',
    template: 'module',
  },
];

function splitPath(path: string) {
  return path === '/' ? [] : path.split('/').filter(Boolean);
}

export function matchRoute(segments: string[]) {
  return routeDefinitions.find((definition) => {
    const patternSegments = splitPath(definition.path);
    if (patternSegments.length !== segments.length) {
      return false;
    }

    return patternSegments.every((part, index) => part.startsWith(':') || part === segments[index]);
  });
}

export function getRouteDefinition(path: string) {
  const route = routeDefinitions.find((definition) => definition.path === path);

  if (!route) {
    throw new Error(`Route definition not found for ${path}`);
  }

  return route;
}

export function getStaticRouteParams() {
  return routeDefinitions
    .filter((definition) => definition.path !== '/')
    .flatMap((definition) => {
      if (definition.staticPaths?.length) {
        return definition.staticPaths.map((segments) => ({ slug: segments }));
      }

      return [{ slug: splitPath(definition.path) }];
    });
}
