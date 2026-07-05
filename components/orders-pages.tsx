'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/auth-context';

type Order = {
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

const STATUS_COLORS: Record<string, string> = {
  Active: 'badge-blue',
  Delivered: 'badge-yellow',
  Completed: 'badge-green',
  Cancelled: 'badge-red',
  Revision: 'badge-orange',
};

function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge ${STATUS_COLORS[status] || 'badge-gray'}`}>{status}</span>;
}

// ─── Client Orders List ──────────────────────────────────────────────────────

export function ClientOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'Active' | 'Completed' | 'Cancelled'>('all');
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    if (!user) return;
    const res = await fetch(`/api/orders?userId=${user.id}&role=client`);
    const json = await res.json();
    setOrders(json.orders || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const tabs = ['all', 'Active', 'Completed', 'Cancelled'] as const;

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>My Orders</h1>
          <p>Track active projects, deliverables and communications.</p>
        </div>
        <a href="/search" className="btn-primary">+ Hire an Agency</a>
      </div>

      <div className="tab-row">
        {tabs.map(t => (
          <button
            key={t}
            className={`tab-btn ${filter === t ? 'active' : ''}`}
            onClick={() => setFilter(t)}
          >
            {t === 'all' ? 'All Orders' : t}
            <span className="tab-count">
              {t === 'all' ? orders.length : orders.filter(o => o.status === t).length}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">Loading orders…</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <h3>No orders yet</h3>
          <p>Find and hire an agency to get started.</p>
          <a href="/search" className="btn-primary">Browse Agencies</a>
        </div>
      ) : (
        <div className="order-list">
          {filtered.map(order => (
            <a key={order.id} href={`/client/orders/${order.id}`} className="order-card">
              <div className="order-card-left">
                <div className="order-title">{order.serviceTitle}</div>
                <div className="order-meta">
                  <span>Agency: <strong>{order.agencyName}</strong></span>
                  <span>•</span>
                  <span>{order.price}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                {order.milestones && (
                  <div className="milestone-bar">
                    <div className="milestone-progress">
                      <div
                        className="milestone-fill"
                        style={{ width: `${(order.milestones.filter(m => m.status === 'Done').length / order.milestones.length) * 100}%` }}
                      />
                    </div>
                    <span className="milestone-label">
                      {order.milestones.filter(m => m.status === 'Done').length}/{order.milestones.length} milestones
                    </span>
                  </div>
                )}
              </div>
              <div className="order-card-right">
                <StatusBadge status={order.status} />
                <span className="arrow-link">View →</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Client Order Workspace ──────────────────────────────────────────────────

export function ClientOrderDetailPage({ orderId }: { orderId: string }) {
  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState<'overview' | 'milestones' | 'deliverables' | 'messages'>('overview');

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(json => { setOrder(json.order); setLoading(false); });
  }, [orderId]);

  const approveDelivery = async () => {
    if (!order) return;
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Completed' }),
    });
    setOrder({ ...order, status: 'Completed' });
  };

  const requestRevision = async () => {
    if (!order) return;
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Revision' }),
    });
    setOrder({ ...order, status: 'Revision' });
  };

  if (loading) return <div className="loading-state">Loading order workspace…</div>;
  if (!order) return <div className="error-state">Order not found.</div>;

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <a href="/client/orders" className="back-link">← Back to Orders</a>
          <h1>{order.serviceTitle}</h1>
          <div className="order-header-meta">
            <StatusBadge status={order.status} />
            <span>with <strong>{order.agencyName}</strong></span>
            <span>·</span>
            <span>{order.price}</span>
          </div>
        </div>
        {order.status === 'Delivered' && (
          <div className="action-group">
            <button className="btn-outline" onClick={requestRevision}>Request Revision</button>
            <button className="btn-primary" onClick={approveDelivery}>Approve & Release Payment 💳</button>
          </div>
        )}
      </div>

      <div className="tab-row">
        {(['overview', 'milestones', 'deliverables', 'messages'] as const).map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="workspace-body">
        {tab === 'overview' && (
          <div className="workspace-grid">
            <div className="workspace-main">
              <div className="info-card">
                <h3>Project Requirements</h3>
                <p>{order.requirements || 'No requirements specified.'}</p>
              </div>
              <div className="info-card">
                <h3>Order Details</h3>
                <div className="detail-grid">
                  <div><label>Order ID</label><span>{order.id}</span></div>
                  <div><label>Status</label><StatusBadge status={order.status} /></div>
                  <div><label>Price</label><span>{order.price}</span></div>
                  <div><label>Created</label><span>{new Date(order.createdAt).toLocaleDateString()}</span></div>
                  <div><label>Last Update</label><span>{new Date(order.updatedAt).toLocaleDateString()}</span></div>
                  <div><label>Agency</label><span>{order.agencyName}</span></div>
                </div>
              </div>
            </div>
            <div className="workspace-side">
              <div className="info-card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <button className="action-btn" onClick={() => setTab('messages')}>💬 Message Agency</button>
                  <button className="action-btn" onClick={() => setTab('deliverables')}>📁 View Deliverables</button>
                  {order.status !== 'Completed' && order.status !== 'Cancelled' && (
                    <button className="action-btn danger" onClick={async () => {
                      await fetch(`/api/orders/${orderId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'Cancelled' }) });
                      setOrder({ ...order, status: 'Cancelled' });
                    }}>❌ Cancel Order</button>
                  )}
                  {order.status === 'Completed' && (
                    <a href={`/client/reviews`} className="action-btn">⭐ Leave a Review</a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'milestones' && (
          <div className="info-card">
            <h3>Project Milestones</h3>
            {!order.milestones || order.milestones.length === 0 ? (
              <p className="hint">No milestones defined for this order.</p>
            ) : (
              <div className="milestone-list">
                {order.milestones.map((m, i) => (
                  <div key={i} className={`milestone-item ${m.status === 'Done' ? 'done' : ''}`}>
                    <div className="milestone-dot">{m.status === 'Done' ? '✅' : '⏳'}</div>
                    <div className="milestone-content">
                      <strong>{m.title}</strong>
                      <span>Due: {m.dueDate}</span>
                    </div>
                    <span className={`milestone-status ${m.status === 'Done' ? 'text-green' : 'text-gray'}`}>{m.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'deliverables' && (
          <div className="info-card">
            <h3>Deliverables</h3>
            {!order.deliverables || order.deliverables.length === 0 ? (
              <div className="empty-state-sm">
                <span>📭</span>
                <p>No files delivered yet. The agency will upload deliverables here.</p>
              </div>
            ) : (
              <div className="file-list">
                {order.deliverables.map((file, i) => (
                  <div key={i} className="file-item">
                    <span className="file-icon">📄</span>
                    <span className="file-name">{file}</span>
                    <button className="btn-outline-sm">Download</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'messages' && (
          <div className="info-card messaging-card">
            <h3>Messages with {order.agencyName}</h3>
            <div className="messages-area">
              <div className="message incoming">
                <div className="msg-avatar">{order.agencyName.charAt(0)}</div>
                <div className="msg-bubble">
                  <strong>{order.agencyName}</strong>
                  <p>Hi! We&apos;ve received your order and are ready to kick off. Please confirm the requirements are accurate and we&apos;ll schedule the kickoff call.</p>
                  <span className="msg-time">Yesterday · 3:42 PM</span>
                </div>
              </div>
            </div>
            <div className="message-input-row">
              <input
                type="text"
                placeholder="Type a message…"
                className="form-input"
                value={message}
                onChange={e => setMessage(e.target.value)}
              />
              <button className="btn-primary" onClick={() => setMessage('')}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Agency Orders List ──────────────────────────────────────────────────────

export function AgencyOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'Active' | 'Delivered' | 'Completed'>('all');
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    if (!user) return;
    const res = await fetch(`/api/orders?userId=${user.id}&role=agency`);
    const json = await res.json();
    setOrders(json.orders || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Active Orders</h1>
          <p>Manage your delivery pipeline and client communications.</p>
        </div>
        <div className="kpi-row">
          <div className="mini-kpi">
            <span>{orders.filter(o => o.status === 'Active').length}</span>
            <label>In Progress</label>
          </div>
          <div className="mini-kpi">
            <span>{orders.filter(o => o.status === 'Delivered').length}</span>
            <label>Delivered</label>
          </div>
          <div className="mini-kpi">
            <span>{orders.filter(o => o.status === 'Completed').length}</span>
            <label>Completed</label>
          </div>
        </div>
      </div>

      <div className="tab-row">
        {(['all', 'Active', 'Delivered', 'Completed'] as const).map(t => (
          <button key={t} className={`tab-btn ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
            {t === 'all' ? 'All Orders' : t}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">Loading orders…</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <h3>No orders in this category</h3>
          <p>New orders will appear here once clients purchase your services.</p>
        </div>
      ) : (
        <div className="order-list">
          {filtered.map(order => (
            <a key={order.id} href={`/agency/orders/${order.id}`} className="order-card">
              <div className="order-card-left">
                <div className="order-title">{order.serviceTitle}</div>
                <div className="order-meta">
                  <span>Client: <strong>{order.clientName}</strong></span>
                  <span>•</span>
                  <span>{order.price}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                {order.milestones && (
                  <div className="milestone-bar">
                    <div className="milestone-progress">
                      <div className="milestone-fill" style={{ width: `${(order.milestones.filter(m => m.status === 'Done').length / order.milestones.length) * 100}%` }} />
                    </div>
                    <span className="milestone-label">{order.milestones.filter(m => m.status === 'Done').length}/{order.milestones.length} done</span>
                  </div>
                )}
              </div>
              <div className="order-card-right">
                <StatusBadge status={order.status} />
                <span className="arrow-link">Manage →</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Agency Order Workspace ──────────────────────────────────────────────────

export function AgencyOrderDetailPage({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'overview' | 'milestones' | 'deliver' | 'messages'>('overview');
  const [deliverNote, setDeliverNote] = useState('');
  const [delivering, setDelivering] = useState(false);

  useEffect(() => {
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(json => { setOrder(json.order); setLoading(false); });
  }, [orderId]);

  const markMilestoneDone = async (index: number) => {
    if (!order || !order.milestones) return;
    const updated = [...order.milestones];
    updated[index] = { ...updated[index], status: 'Done' };
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ milestones: updated }),
    });
    setOrder({ ...order, milestones: updated });
  };

  const deliverOrder = async () => {
    if (!order) return;
    setDelivering(true);
    const newDeliverables = [...(order.deliverables || []), 'final-deliverables.zip'];
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Delivered', deliverables: newDeliverables }),
    });
    setOrder({ ...order, status: 'Delivered', deliverables: newDeliverables });
    setDelivering(false);
    setTab('overview');
  };

  if (loading) return <div className="loading-state">Loading order workspace…</div>;
  if (!order) return <div className="error-state">Order not found.</div>;

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <a href="/agency/orders" className="back-link">← Back to Orders</a>
          <h1>{order.serviceTitle}</h1>
          <div className="order-header-meta">
            <StatusBadge status={order.status} />
            <span>Client: <strong>{order.clientName}</strong></span>
            <span>·</span>
            <span>{order.price}</span>
          </div>
        </div>
        {order.status === 'Active' && (
          <button className="btn-primary" onClick={() => setTab('deliver')}>📦 Deliver Order</button>
        )}
      </div>

      <div className="tab-row">
        {(['overview', 'milestones', 'deliver', 'messages'] as const).map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="workspace-body">
        {tab === 'overview' && (
          <div className="workspace-grid">
            <div className="workspace-main">
              <div className="info-card">
                <h3>Client Requirements</h3>
                <p>{order.requirements || 'No specific requirements provided.'}</p>
              </div>
              <div className="info-card">
                <h3>Order Summary</h3>
                <div className="detail-grid">
                  <div><label>Order ID</label><span>{order.id}</span></div>
                  <div><label>Status</label><StatusBadge status={order.status} /></div>
                  <div><label>Revenue</label><span>{order.price}</span></div>
                  <div><label>Client</label><span>{order.clientName}</span></div>
                  <div><label>Placed</label><span>{new Date(order.createdAt).toLocaleDateString()}</span></div>
                </div>
              </div>
            </div>
            <div className="workspace-side">
              <div className="info-card">
                <h3>Delivery Status</h3>
                {order.deliverables && order.deliverables.length > 0 ? (
                  <div className="file-list">
                    {order.deliverables.map((f, i) => (
                      <div key={i} className="file-item"><span className="file-icon">📄</span><span>{f}</span></div>
                    ))}
                  </div>
                ) : (
                  <p className="hint">No files delivered yet.</p>
                )}
                {order.status === 'Active' && (
                  <button className="btn-primary mt-2" onClick={() => setTab('deliver')}>📦 Submit Delivery</button>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'milestones' && (
          <div className="info-card">
            <h3>Milestones</h3>
            {!order.milestones || order.milestones.length === 0 ? (
              <p className="hint">No milestones for this order.</p>
            ) : (
              <div className="milestone-list">
                {order.milestones.map((m, i) => (
                  <div key={i} className={`milestone-item ${m.status === 'Done' ? 'done' : ''}`}>
                    <div className="milestone-dot">{m.status === 'Done' ? '✅' : '⏳'}</div>
                    <div className="milestone-content">
                      <strong>{m.title}</strong>
                      <span>Due: {m.dueDate}</span>
                    </div>
                    <div className="milestone-actions">
                      {m.status !== 'Done' ? (
                        <button className="btn-outline-sm" onClick={() => markMilestoneDone(i)}>Mark Done</button>
                      ) : (
                        <span className="text-green">Completed</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'deliver' && (
          <div className="info-card">
            <h3>Submit Delivery</h3>
            {order.status !== 'Active' ? (
              <div className="info-box">
                This order has already been {order.status === 'Delivered' ? 'delivered and awaits client approval' : order.status.toLowerCase()}. No further delivery needed.
              </div>
            ) : (
              <>
                <div className="upload-zone">
                  <span className="upload-icon">📦</span>
                  <strong>Upload deliverable files</strong>
                  <small>ZIP, PDF, Figma, any format · max 500 MB</small>
                  <button className="btn-outline-sm">Browse files</button>
                </div>
                <div className="form-group mt-2">
                  <label>Delivery message to client</label>
                  <textarea
                    className="form-input"
                    rows={4}
                    placeholder="Describe what you've delivered and any instructions…"
                    value={deliverNote}
                    onChange={e => setDeliverNote(e.target.value)}
                  />
                </div>
                <button className="btn-primary" onClick={deliverOrder} disabled={delivering}>
                  {delivering ? 'Submitting…' : '🚀 Submit Delivery'}
                </button>
              </>
            )}
          </div>
        )}

        {tab === 'messages' && (
          <div className="info-card messaging-card">
            <h3>Messages with {order.clientName}</h3>
            <div className="messages-area">
              <div className="message outgoing">
                <div className="msg-bubble">
                  <strong>You</strong>
                  <p>Hello! We&apos;ve kicked off your project. We&apos;ll have an initial update ready by end of the week.</p>
                  <span className="msg-time">2 days ago</span>
                </div>
                <div className="msg-avatar self">A</div>
              </div>
            </div>
            <div className="message-input-row">
              <input type="text" placeholder="Type a message…" className="form-input" />
              <button className="btn-primary">Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
