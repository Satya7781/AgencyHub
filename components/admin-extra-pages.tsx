'use client';

import React, { useState, useEffect } from 'react';

type Service = {
  id: string;
  agencyId: string;
  agencyName: string;
  title: string;
  description: string;
  price: string;
  category: string;
  deliveryTime: string;
  status?: string;
};

type Order = {
  id: string;
  serviceTitle: string;
  clientName: string;
  agencyName: string;
  status: string;
  price: string;
  createdAt: string;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  serviceCount: number;
  active: boolean;
};

// ─── Admin: Service Moderation ────────────────────────────────────────────────

export function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [filter, setFilter] = useState<'all' | 'Pending Review' | 'Active' | 'Rejected'>('Pending Review');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(json => { setServices(json.services || []); setLoading(false); });
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setServices(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const filtered = filter === 'all' ? services : services.filter(s => s.status === filter);
  const pendingCount = services.filter(s => s.status === 'Pending Review').length;

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Service Moderation</h1>
          <p>Review and approve new services submitted by agencies.</p>
        </div>
        {pendingCount > 0 && (
          <div className="alert-badge">⚠️ {pendingCount} awaiting review</div>
        )}
      </div>

      <div className="tab-row">
        {(['Pending Review', 'Active', 'Rejected', 'all'] as const).map(t => (
          <button key={t} className={`tab-btn ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
            {t === 'all' ? 'All Services' : t}
            <span className="tab-count">{t === 'all' ? services.length : services.filter(s => s.status === t).length}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">Loading services…</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">✅</span>
          <h3>No services in this category</h3>
        </div>
      ) : (
        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Agency</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(service => (
                <tr key={service.id}>
                  <td>
                    <div className="table-primary">{service.title}</div>
                    <div className="table-secondary">{service.description.slice(0, 60)}…</div>
                  </td>
                  <td>{service.agencyName}</td>
                  <td><span className="tag-chip">{service.category}</span></td>
                  <td>{service.price}</td>
                  <td>
                    <span className={`status-badge ${service.status === 'Active' ? 'badge-green' : service.status === 'Pending Review' ? 'badge-yellow' : service.status === 'Rejected' ? 'badge-red' : 'badge-gray'}`}>
                      {service.status || 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="action-group-sm">
                      {service.status !== 'Active' && (
                        <button className="btn-green-sm" onClick={() => updateStatus(service.id, 'Active')}>Approve</button>
                      )}
                      {service.status !== 'Rejected' && (
                        <button className="btn-red-sm" onClick={() => updateStatus(service.id, 'Rejected')}>Reject</button>
                      )}
                      {service.status === 'Active' && (
                        <button className="btn-outline-sm" onClick={() => updateStatus(service.id, 'Paused')}>Pause</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Admin: Order Management ──────────────────────────────────────────────────

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/orders')
      .then(r => r.json())
      .then(json => { setOrders(json.orders || []); setLoading(false); });
  }, []);

  const filtered = orders.filter(o => {
    const matchesFilter = filter === 'all' || o.status === filter;
    const matchesSearch = !search || o.serviceTitle.toLowerCase().includes(search.toLowerCase()) || o.clientName.toLowerCase().includes(search.toLowerCase()) || o.agencyName.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const STATUS_COLORS: Record<string, string> = { Active: 'badge-blue', Delivered: 'badge-yellow', Completed: 'badge-green', Cancelled: 'badge-red', Revision: 'badge-orange' };

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Order Management</h1>
          <p>Monitor all platform orders and resolve disputes.</p>
        </div>
        <div className="kpi-row">
          <div className="mini-kpi"><span>{orders.filter(o => o.status === 'Active').length}</span><label>Active</label></div>
          <div className="mini-kpi"><span>{orders.filter(o => o.status === 'Completed').length}</span><label>Completed</label></div>
          <div className="mini-kpi"><span>{orders.length}</span><label>Total</label></div>
        </div>
      </div>

      <div className="filter-row">
        <input type="text" className="search-input" placeholder="Search by service, client, or agency…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="form-input filter-select" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All Statuses</option>
          <option>Active</option>
          <option>Delivered</option>
          <option>Completed</option>
          <option>Cancelled</option>
          <option>Revision</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-state">Loading orders…</div>
      ) : (
        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Service</th>
                <th>Client</th>
                <th>Agency</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="empty-row">No orders match your filter.</td></tr>
              ) : filtered.map(order => (
                <tr key={order.id}>
                  <td><code className="order-id">{order.id.slice(0, 12)}…</code></td>
                  <td><div className="table-primary">{order.serviceTitle}</div></td>
                  <td>{order.clientName}</td>
                  <td>{order.agencyName}</td>
                  <td>{order.price}</td>
                  <td><span className={`status-badge ${STATUS_COLORS[order.status] || 'badge-gray'}`}>{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-group-sm">
                      <a href="/admin/disputes" className="btn-outline-sm">Dispute</a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Admin: Categories ────────────────────────────────────────────────────────

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', icon: '📦' });

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(json => { setCategories(json.categories || []); setLoading(false); });
  }, []);

  const addCategory = async () => {
    if (!form.name) return;
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    setCategories([...categories, json.category]);
    setForm({ name: '', description: '', icon: '📦' });
    setShowForm(false);
  };

  const toggleActive = async (cat: Category) => {
    const res = await fetch('/api/categories', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: cat.id, active: !cat.active }),
    });
    const json = await res.json();
    setCategories(prev => prev.map(c => c.id === cat.id ? json.category : c));
  };

  const deleteCategory = async (id: string) => {
    await fetch(`/api/categories?id=${id}`, { method: 'DELETE' });
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="portal-page">
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Category</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
            </div>
            <div className="form-group">
              <label>Icon (emoji)</label>
              <input type="text" className="form-input" placeholder="📦" value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Category name *</label>
              <input type="text" className="form-input" placeholder="e.g. Video Production" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea className="form-input" rows={3} placeholder="Short description of the category" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-primary" onClick={addCategory} disabled={!form.name}>Add Category</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1>Categories & Tags</h1>
          <p>Manage service categories shown to clients and agencies.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>+ Add Category</button>
      </div>

      {loading ? (
        <div className="loading-state">Loading categories…</div>
      ) : (
        <div className="admin-table-card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Slug</th>
                <th>Description</th>
                <th>Services</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(cat => (
                <tr key={cat.id}>
                  <td>
                    <div className="table-primary">
                      <span className="cat-icon">{cat.icon}</span>
                      {cat.name}
                    </div>
                  </td>
                  <td><code className="slug-code">{cat.slug}</code></td>
                  <td className="desc-cell">{cat.description}</td>
                  <td>{cat.serviceCount}</td>
                  <td>
                    <span className={`status-badge ${cat.active ? 'badge-green' : 'badge-gray'}`}>
                      {cat.active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className="action-group-sm">
                      <button className="btn-outline-sm" onClick={() => toggleActive(cat)}>
                        {cat.active ? 'Hide' : 'Activate'}
                      </button>
                      <button className="btn-red-sm" onClick={() => deleteCategory(cat.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Admin: Email Templates ───────────────────────────────────────────────────

export function AdminEmailTemplatesPage() {
  const templates = [
    { id: 'tpl-1', name: 'Welcome - Client', trigger: 'Client Registration', subject: 'Welcome to AgencyHub, {{name}}!', lastUpdated: '2026-06-10', status: 'Active' },
    { id: 'tpl-2', name: 'Welcome - Agency', trigger: 'Agency Registration', subject: 'Your AgencyHub application has been received', lastUpdated: '2026-06-10', status: 'Active' },
    { id: 'tpl-3', name: 'Agency Approved', trigger: 'Admin Approves Agency', subject: '🎉 Your agency is now live on AgencyHub!', lastUpdated: '2026-06-12', status: 'Active' },
    { id: 'tpl-4', name: 'Agency Rejected', trigger: 'Admin Rejects Agency', subject: 'Update on your AgencyHub application', lastUpdated: '2026-06-12', status: 'Active' },
    { id: 'tpl-5', name: 'New Order (Agency)', trigger: 'Order Placed', subject: '🛒 New order: {{serviceTitle}}', lastUpdated: '2026-06-15', status: 'Active' },
    { id: 'tpl-6', name: 'Order Delivered', trigger: 'Agency Delivers', subject: '📦 {{agencyName}} has delivered your order', lastUpdated: '2026-06-15', status: 'Active' },
    { id: 'tpl-7', name: 'Order Completed', trigger: 'Client Approves', subject: '✅ Order completed — payment released', lastUpdated: '2026-06-18', status: 'Active' },
    { id: 'tpl-8', name: 'New Proposal', trigger: 'Agency Bids on Request', subject: 'You have a new proposal from {{agencyName}}', lastUpdated: '2026-06-20', status: 'Active' },
    { id: 'tpl-9', name: 'Payout Released', trigger: 'Funds Released to Agency', subject: '💸 Payout of {{amount}} processed', lastUpdated: '2026-06-25', status: 'Active' },
    { id: 'tpl-10', name: 'Dispute Opened', trigger: 'Client / Agency Raises Dispute', subject: '⚠️ A dispute has been opened on order #{{orderId}}', lastUpdated: '2026-07-01', status: 'Active' },
    { id: 'tpl-11', name: 'Password Reset', trigger: 'Forgot Password Flow', subject: 'Reset your AgencyHub password', lastUpdated: '2026-06-05', status: 'Active' },
    { id: 'tpl-12', name: 'Weekly Digest', trigger: 'Every Monday 9AM', subject: 'Your AgencyHub week in review', lastUpdated: '2026-06-30', status: 'Draft' },
  ];

  const [selected, setSelected] = useState<typeof templates[0] | null>(null);

  return (
    <div className="portal-page">
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-card modal-wide" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit: {selected.name}</h2>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="form-group">
              <label>Email subject</label>
              <input type="text" className="form-input" defaultValue={selected.subject} />
            </div>
            <div className="form-group">
              <label>Template body</label>
              <textarea className="form-input email-body-textarea" rows={12} defaultValue={`Hi {{name}},\n\nThis is the email body for "${selected.name}".\n\nYou can use template variables like {{name}}, {{agencyName}}, {{serviceTitle}}, {{amount}}, {{orderId}}.\n\nBest regards,\nThe AgencyHub Team`} />
            </div>
            <div className="info-box">
              📌 Available variables: <code>{'{{name}}'}</code> <code>{'{{agencyName}}'}</code> <code>{'{{serviceTitle}}'}</code> <code>{'{{orderId}}'}</code> <code>{'{{amount}}'}</code>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setSelected(null)}>Cancel</button>
              <button className="btn-outline">Send Test Email</button>
              <button className="btn-primary" onClick={() => setSelected(null)}>Save Template</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1>Email Templates</h1>
          <p>Manage all system notification email templates.</p>
        </div>
        <div className="kpi-row">
          <div className="mini-kpi"><span>{templates.filter(t => t.status === 'Active').length}</span><label>Active</label></div>
          <div className="mini-kpi"><span>{templates.filter(t => t.status === 'Draft').length}</span><label>Drafts</label></div>
        </div>
      </div>

      <div className="admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Template Name</th>
              <th>Trigger</th>
              <th>Subject Preview</th>
              <th>Last Updated</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {templates.map(tpl => (
              <tr key={tpl.id}>
                <td><div className="table-primary">{tpl.name}</div></td>
                <td><span className="tag-chip">{tpl.trigger}</span></td>
                <td className="desc-cell">{tpl.subject}</td>
                <td>{tpl.lastUpdated}</td>
                <td>
                  <span className={`status-badge ${tpl.status === 'Active' ? 'badge-green' : 'badge-yellow'}`}>
                    {tpl.status}
                  </span>
                </td>
                <td>
                  <button className="btn-outline-sm" onClick={() => setSelected(tpl)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
