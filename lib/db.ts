import fs from 'fs';
import path from 'path';
import { featuredAgencies, featuredServices } from './site-data';

const DB_FILE = path.join(process.cwd(), 'lib', 'db.json');

export type UserRole = 'admin' | 'agency' | 'client';

export type User = {
  id: string;
  email: string;
  password?: string;
  role: UserRole;
  name: string;
  agencyName?: string;
  description?: string;
  location?: string;
  badge?: string;
  rating?: number;
  projects?: number;
  startingAt?: string;
  status?: 'Approved' | 'Pending' | 'Suspended';
};

export type Service = {
  id: string;
  agencyId: string;
  agencyName: string;
  title: string;
  description: string;
  price: string;
  category: string;
  deliveryTime: string;
  status?: 'Active' | 'Pending Review' | 'Rejected' | 'Paused';
};

export type Order = {
  id: string;
  serviceId: string;
  serviceTitle: string;
  clientId: string;
  clientName: string;
  agencyId: string;
  agencyName: string;
  status: 'Active' | 'Delivered' | 'Completed' | 'Cancelled' | 'Revision';
  price: string;
  requirements?: string;
  deliverables?: string[];
  milestones?: { title: string; status: 'Pending' | 'Done'; dueDate: string }[];
  createdAt: string;
  updatedAt: string;
};

export type Request = {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description: string;
  budget: string;
  deadline: string;
  category: string;
  status: 'Open' | 'Awarded' | 'Closed';
  bids: Bid[];
  createdAt: string;
};

export type Bid = {
  id: string;
  requestId: string;
  agencyId: string;
  agencyName: string;
  price: string;
  proposal: string;
  deliveryTime: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  createdAt: string;
};

export type Review = {
  id: string;
  orderId: string;
  clientId: string;
  clientName: string;
  agencyId: string;
  agencyName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  serviceCount: number;
  active: boolean;
};

export type DBData = {
  users: User[];
  services: Service[];
  orders: Order[];
  requests: Request[];
  reviews: Review[];
  categories: Category[];
};

export function getDB(): DBData {
  if (!fs.existsSync(DB_FILE)) {
    const initialData = seedDatabase();
    saveDB(initialData);
    return initialData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const data = JSON.parse(raw) as DBData;
    // Ensure new collections exist if DB was created before them
    if (!data.orders) data.orders = [];
    if (!data.requests) data.requests = seedRequests(data.users);
    if (!data.reviews) data.reviews = seedReviews(data.users, data.orders);
    if (!data.categories) data.categories = seedCategories();
    return data;
  } catch (error) {
    console.error('Error reading database file, reseeding...', error);
    const initialData = seedDatabase();
    saveDB(initialData);
    return initialData;
  }
}

export function saveDB(data: DBData): void {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function seedCategories(): Category[] {
  return [
    { id: 'cat-1', name: 'Brand Strategy', slug: 'brand-strategy', description: 'Identity, messaging, and brand positioning.', icon: '🎨', serviceCount: 42, active: true },
    { id: 'cat-2', name: 'Performance Marketing', slug: 'performance-marketing', description: 'Paid acquisition, lifecycle, and analytics programs.', icon: '📈', serviceCount: 67, active: true },
    { id: 'cat-3', name: 'Product Design', slug: 'product-design', description: 'UX research, wireframing, and UI design systems.', icon: '✏️', serviceCount: 55, active: true },
    { id: 'cat-4', name: 'Web Development', slug: 'web-development', description: 'Composable commerce and high-performance web apps.', icon: '💻', serviceCount: 89, active: true },
    { id: 'cat-5', name: 'Mobile Apps', slug: 'mobile-apps', description: 'iOS, Android, and cross-platform development.', icon: '📱', serviceCount: 34, active: true },
    { id: 'cat-6', name: 'AI Automation', slug: 'ai-automation', description: 'Copilots, prompt ops, and workflow automation.', icon: '🤖', serviceCount: 28, active: true },
    { id: 'cat-7', name: 'SEO & Content', slug: 'seo-content', description: 'Technical SEO, content strategy, and copywriting.', icon: '🔍', serviceCount: 51, active: true },
    { id: 'cat-8', name: 'Security & Compliance', slug: 'security-compliance', description: 'Pen testing, audits, and regulatory compliance.', icon: '🔒', serviceCount: 19, active: true },
  ];
}

function seedRequests(users: User[]): Request[] {
  const clientUser = users.find(u => u.role === 'client');
  if (!clientUser) return [];
  return [
    {
      id: 'req-1',
      clientId: clientUser.id,
      clientName: clientUser.name,
      title: 'Custom E-Commerce Platform with AI Recommendations',
      description: 'We need a fully custom Next.js e-commerce platform with AI-powered product recommendations, checkout flow, and admin dashboard.',
      budget: '$25,000 - $40,000',
      deadline: '2026-09-01',
      category: 'Web Development',
      status: 'Open',
      bids: [],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'req-2',
      clientId: clientUser.id,
      clientName: clientUser.name,
      title: 'Brand Identity Redesign for SaaS Startup',
      description: 'Complete rebrand for a B2B SaaS startup: logo, color system, typography, brand guidelines, and pitch deck template.',
      budget: '$8,000 - $15,000',
      deadline: '2026-08-15',
      category: 'Brand Strategy',
      status: 'Open',
      bids: [],
      createdAt: new Date().toISOString(),
    },
  ];
}

function seedReviews(users: User[], orders: Order[]): Review[] {
  const client = users.find(u => u.role === 'client');
  const agency = users.find(u => u.role === 'agency');
  if (!client || !agency) return [];

  return [
    {
      id: 'review-1',
      orderId: 'order-seed-1',
      clientId: client.id,
      clientName: client.name,
      agencyId: agency.id,
      agencyName: agency.agencyName || agency.name,
      rating: 5,
      comment: 'Exceptional work and communication throughout the project. Delivered exactly what we needed, ahead of schedule.',
      createdAt: new Date().toISOString(),
    },
  ];
}

function seedDatabase(): DBData {
  const users: User[] = [
    {
      id: 'admin-1',
      email: 'admin@agencyhub.com',
      password: 'admin123',
      role: 'admin',
      name: 'System Admin',
    },
    {
      id: 'client-1',
      email: 'client@buyer.com',
      password: 'client123',
      role: 'client',
      name: 'Maya Chen',
    },
  ];

  featuredAgencies.forEach((agency, index) => {
    const slug = agency.name.toLowerCase().replace(/\s+/g, '-');
    users.push({
      id: `agency-${index + 1}`,
      email: `${slug}@agency.com`,
      password: `${slug}123`,
      role: 'agency',
      name: `${agency.name} Owner`,
      agencyName: agency.name,
      description: agency.description,
      location: agency.location,
      badge: agency.badge,
      rating: agency.rating,
      projects: agency.projects,
      startingAt: agency.startingAt,
      status: 'Approved',
    });
  });

  const services: Service[] = [];
  featuredServices.forEach((service, index) => {
    const agencyUser = users.find(u => u.agencyName === service.agency);
    services.push({
      id: `service-${index + 1}`,
      agencyId: agencyUser ? agencyUser.id : 'agency-1',
      agencyName: service.agency,
      title: service.title,
      description: `Premium, highly optimized B2B package specializing in ${service.title} delivered by professional developers and designers.`,
      price: service.budget,
      category: 'Web Development',
      deliveryTime: service.delivery,
      status: 'Active',
    });
  });

  const clientUser = users.find(u => u.role === 'client')!;
  const agencyUser = users.find(u => u.role === 'agency')!;

  const orders: Order[] = [
    {
      id: 'order-seed-1',
      serviceId: 'service-1',
      serviceTitle: 'Fractional growth squad',
      clientId: clientUser.id,
      clientName: clientUser.name,
      agencyId: agencyUser.id,
      agencyName: agencyUser.agencyName || agencyUser.name,
      status: 'Active',
      price: '$12,000',
      requirements: 'We need a full growth strategy including paid media, lifecycle emails, and weekly reporting.',
      deliverables: [],
      milestones: [
        { title: 'Strategy kickoff and audit', status: 'Done', dueDate: '2026-07-10' },
        { title: 'Campaign launch (Phase 1)', status: 'Pending', dueDate: '2026-07-25' },
        { title: 'First reporting cycle', status: 'Pending', dueDate: '2026-08-05' },
      ],
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'order-seed-2',
      serviceId: 'service-2',
      serviceTitle: 'Enterprise landing system',
      clientId: clientUser.id,
      clientName: clientUser.name,
      agencyId: agencyUser.id,
      agencyName: agencyUser.agencyName || agencyUser.name,
      status: 'Completed',
      price: '$24,000',
      requirements: 'Redesign our enterprise landing pages in Next.js with composable components.',
      deliverables: ['figma-final.fig', 'nextjs-repo.zip'],
      milestones: [
        { title: 'Discovery & wireframes', status: 'Done', dueDate: '2026-06-10' },
        { title: 'Design system delivery', status: 'Done', dueDate: '2026-06-20' },
        { title: 'Development handoff', status: 'Done', dueDate: '2026-07-01' },
      ],
      createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const requests = seedRequests(users);
  const reviews = seedReviews(users, orders);
  const categories = seedCategories();

  return { users, services, orders, requests, reviews, categories };
}
