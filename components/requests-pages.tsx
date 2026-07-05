'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/components/auth-context';

type Bid = {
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

type Request = {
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

// ─── Client: New Request Form ────────────────────────────────────────────────

export function ClientNewRequestPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: '', description: '', budget: '', deadline: '', category: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = ['Web Development', 'Brand Strategy', 'Performance Marketing', 'Product Design', 'Mobile Apps', 'AI & Automation', 'SEO & Content', 'Security & Compliance'];

  const handleSubmit = async () => {
    if (!user || !form.title || !form.budget || !form.category) return;
    setSubmitting(true);
    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, clientId: user.id, clientName: user.name }),
    });
    if (res.ok) setSuccess(true);
    setSubmitting(false);
  };

  if (success) {
    return (
      <div className="portal-page">
        <div className="success-screen">
          <div className="success-icon">🎉</div>
          <h2>Request posted successfully!</h2>
          <p>Agencies will submit proposals within 24–48 hours. You&apos;ll be notified by email.</p>
          <div className="action-group">
            <a href="/client/requests" className="btn-primary">View My Requests</a>
            <a href="/client" className="btn-outline">Go to Dashboard</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <a href="/client/requests" className="back-link">← Back to Requests</a>
          <h1>Post a Project Request</h1>
          <p>Describe your project and receive proposals from vetted agencies.</p>
        </div>
      </div>

      <div className="form-card">
        <div className="form-section">
          <h3>📋 Project Details</h3>
          <div className="form-group">
            <label>Project title *</label>
            <input type="text" className="form-input" placeholder="e.g. Custom E-Commerce Platform with AI Recommendations" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Detailed description *</label>
            <textarea className="form-input" rows={6} placeholder="Describe your project in detail: goals, key features, technical requirements, target audience…" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Category *</label>
            <select className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select a category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="form-section">
          <h3>💰 Budget & Timeline</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Budget range *</label>
              <select className="form-input" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
                <option value="">Select budget</option>
                <option>Under $5,000</option>
                <option>$5,000 – $15,000</option>
                <option>$15,000 – $50,000</option>
                <option>$50,000 – $150,000</option>
                <option>$150,000+</option>
              </select>
            </div>
            <div className="form-group">
              <label>Target start / deadline</label>
              <input type="date" className="form-input" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="form-footer">
          <div className="info-box">
            🔒 Your request is only visible to Verified agencies. Average response time: <strong>18 hours</strong>.
          </div>
          <button className="btn-primary" onClick={handleSubmit} disabled={submitting || !form.title || !form.budget || !form.category}>
            {submitting ? 'Posting…' : '🚀 Post Request'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Client: View Requests & Bids ────────────────────────────────────────────

export function ClientRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Request | null>(null);

  const fetch_ = useCallback(async () => {
    if (!user) return;
    const res = await fetch(`/api/requests?clientId=${user.id}`);
    const json = await res.json();
    setRequests(json.requests || []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetch_(); }, [fetch_]);

  if (selected) {
    return (
      <div className="portal-page">
        <div className="page-header">
          <div>
            <button className="back-link" onClick={() => setSelected(null)}>← Back to Requests</button>
            <h1>{selected.title}</h1>
            <div className="order-header-meta">
              <span className={`status-badge ${selected.status === 'Open' ? 'badge-blue' : 'badge-green'}`}>{selected.status}</span>
              <span>Budget: <strong>{selected.budget}</strong></span>
              <span>·</span>
              <span>{selected.bids.length} proposals</span>
            </div>
          </div>
        </div>
        <div className="workspace-grid">
          <div className="workspace-main">
            <div className="info-card">
              <h3>Project Description</h3>
              <p>{selected.description}</p>
            </div>
            <div className="info-card">
              <h3>Proposals ({selected.bids.length})</h3>
              {selected.bids.length === 0 ? (
                <div className="empty-state-sm"><span>⏳</span><p>Awaiting agency proposals. Agencies typically respond within 24 hours.</p></div>
              ) : (
                <div className="bid-list">
                  {selected.bids.map(bid => (
                    <div key={bid.id} className="bid-card">
                      <div className="bid-header">
                        <div>
                          <strong>{bid.agencyName}</strong>
                          <span className="bid-meta">· {bid.price} · {bid.deliveryTime}</span>
                        </div>
                        <span className={`status-badge ${bid.status === 'Pending' ? 'badge-gray' : bid.status === 'Accepted' ? 'badge-green' : 'badge-red'}`}>{bid.status}</span>
                      </div>
                      <p className="bid-proposal">{bid.proposal}</p>
                      {bid.status === 'Pending' && (
                        <div className="bid-actions">
                          <button className="btn-outline">Message Agency</button>
                          <button className="btn-primary">Accept Proposal</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="workspace-side">
            <div className="info-card">
              <h3>Details</h3>
              <div className="detail-grid">
                <div><label>Category</label><span>{selected.category}</span></div>
                <div><label>Budget</label><span>{selected.budget}</span></div>
                <div><label>Deadline</label><span>{selected.deadline || 'Flexible'}</span></div>
                <div><label>Posted</label><span>{new Date(selected.createdAt).toLocaleDateString()}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>My Project Requests</h1>
          <p>Manage custom requests and review agency proposals.</p>
        </div>
        <a href="/client/requests/new" className="btn-primary">+ Post New Request</a>
      </div>

      {loading ? (
        <div className="loading-state">Loading requests…</div>
      ) : requests.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📨</span>
          <h3>No requests yet</h3>
          <p>Post a custom project request and receive proposals from vetted agencies.</p>
          <a href="/client/requests/new" className="btn-primary">Post a Request</a>
        </div>
      ) : (
        <div className="order-list">
          {requests.map(req => (
            <button key={req.id} className="order-card" onClick={() => setSelected(req)}>
              <div className="order-card-left">
                <div className="order-title">{req.title}</div>
                <div className="order-meta">
                  <span>Category: <strong>{req.category}</strong></span>
                  <span>•</span>
                  <span>Budget: {req.budget}</span>
                  <span>•</span>
                  <span>{req.bids.length} proposals</span>
                </div>
              </div>
              <div className="order-card-right">
                <span className={`status-badge ${req.status === 'Open' ? 'badge-blue' : 'badge-green'}`}>{req.status}</span>
                <span className="arrow-link">View →</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Agency: Proposals Board ─────────────────────────────────────────────────

export function AgencyProposalsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [bidForm, setBidForm] = useState<{ requestId: string; price: string; proposal: string; deliveryTime: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/requests?status=Open')
      .then(r => r.json())
      .then(json => { setRequests(json.requests || []); setLoading(false); });
  }, []);

  const submitBid = async () => {
    if (!bidForm || !user) return;
    setSubmitting(true);
    await fetch('/api/requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...bidForm, agencyId: user.id, agencyName: user.agencyName || user.name }),
    });
    setBidForm(null);
    const res = await fetch('/api/requests?status=Open');
    const json = await res.json();
    setRequests(json.requests || []);
    setSubmitting(false);
  };

  const alreadyBid = (req: Request) => req.bids.some(b => b.agencyId === user?.id);

  return (
    <div className="portal-page">
      {bidForm && (
        <div className="modal-overlay" onClick={() => setBidForm(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Submit Proposal</h2>
              <button className="modal-close" onClick={() => setBidForm(null)}>×</button>
            </div>
            <div className="form-group">
              <label>Your price</label>
              <input type="text" className="form-input" placeholder="e.g. $12,000" value={bidForm.price} onChange={e => setBidForm({ ...bidForm, price: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Estimated delivery time</label>
              <input type="text" className="form-input" placeholder="e.g. 6 weeks" value={bidForm.deliveryTime} onChange={e => setBidForm({ ...bidForm, deliveryTime: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Proposal message</label>
              <textarea className="form-input" rows={5} placeholder="Why is your agency the right fit? Describe your approach…" value={bidForm.proposal} onChange={e => setBidForm({ ...bidForm, proposal: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setBidForm(null)}>Cancel</button>
              <button className="btn-primary" onClick={submitBid} disabled={submitting || !bidForm.price || !bidForm.proposal}>
                {submitting ? 'Submitting…' : '🚀 Submit Proposal'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1>Client Proposals Board</h1>
          <p>Browse open project requests and submit competitive bids.</p>
        </div>
        <div className="mini-kpi">
          <span>{requests.length}</span>
          <label>Open Requests</label>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading requests…</div>
      ) : requests.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📭</span>
          <h3>No open requests</h3>
          <p>Check back soon — clients post new requests daily.</p>
        </div>
      ) : (
        <div className="request-board">
          {requests.map(req => (
            <div key={req.id} className="request-card">
              <div className="request-card-header">
                <div>
                  <div className="request-title">{req.title}</div>
                  <div className="order-meta">
                    <span>{req.category}</span>
                    <span>•</span>
                    <span>{req.budget}</span>
                    {req.deadline && <><span>•</span><span>By {req.deadline}</span></>}
                  </div>
                </div>
                <div className="request-bids-count">{req.bids.length} proposals</div>
              </div>
              <p className="request-desc">{req.description.slice(0, 200)}{req.description.length > 200 ? '…' : ''}</p>
              <div className="request-footer">
                <span className="request-posted">Posted {new Date(req.createdAt).toLocaleDateString()}</span>
                {alreadyBid(req) ? (
                  <span className="status-badge badge-green">✅ Proposal Submitted</span>
                ) : (
                  <button className="btn-primary" onClick={() => setBidForm({ requestId: req.id, price: '', proposal: '', deliveryTime: '' })}>
                    Submit Proposal
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Client: Saved Agencies/Services ─────────────────────────────────────────

export function ClientSavedPage() {
  const savedAgencies = [
    { id: 'a1', name: 'Orbit Growth', specialty: 'Performance Marketing', rating: 4.9, location: 'New York', badge: 'Top Rated' },
    { id: 'a2', name: 'Pixel Craft Studio', specialty: 'Brand Design', rating: 4.8, location: 'London', badge: 'Rising Star' },
  ];
  const savedServices = [
    { id: 's1', title: 'E-Commerce Launchpad', agency: 'Vertex Digital', price: 'From $8,500', category: 'Web Development' },
    { id: 's2', title: 'Full Brand Identity System', agency: 'Orbit Growth', price: 'From $5,200', category: 'Brand Strategy' },
  ];

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Saved & Favourites</h1>
          <p>Agencies and services you&apos;ve bookmarked for later.</p>
        </div>
        <a href="/directory" className="btn-outline">Browse Directory →</a>
      </div>

      <div className="section-block">
        <h2>Saved Agencies <span className="count-badge">{savedAgencies.length}</span></h2>
        <div className="saved-grid">
          {savedAgencies.map(a => (
            <div key={a.id} className="saved-card">
              <div className="saved-card-header">
                <div className="agency-avatar-lg">{a.name.charAt(0)}</div>
                <button className="unsave-btn" title="Remove from saved">♡</button>
              </div>
              <div className="saved-card-body">
                <div className="saved-name">{a.name}</div>
                <div className="saved-meta">{a.specialty} · {a.location}</div>
                <div className="saved-rating">⭐ {a.rating} · <span className="badge-mini">{a.badge}</span></div>
              </div>
              <div className="saved-card-footer">
                <a href="/directory" className="btn-outline-sm">View Profile</a>
                <a href="/client/briefs" className="btn-primary-sm">Hire</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-block">
        <h2>Saved Services <span className="count-badge">{savedServices.length}</span></h2>
        <div className="order-list">
          {savedServices.map(s => (
            <div key={s.id} className="order-card">
              <div className="order-card-left">
                <div className="order-title">{s.title}</div>
                <div className="order-meta">
                  <span>by <strong>{s.agency}</strong></span>
                  <span>•</span>
                  <span>{s.category}</span>
                  <span>•</span>
                  <span>{s.price}</span>
                </div>
              </div>
              <div className="order-card-right">
                <button className="btn-outline-sm">Remove</button>
                <a href="/search" className="btn-primary-sm">View</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Client: Reviews ─────────────────────────────────────────────────────────

export function ClientReviewsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'pending' | 'submitted'>('pending');
  const [reviewForm, setReviewForm] = useState<{ orderId: string; agencyName: string; rating: number; comment: string } | null>(null);

  const pendingReviews = [{ orderId: 'order-seed-2', agencyName: 'Stellar Digital', serviceTitle: 'Enterprise Landing System' }];

  const submitReview = async () => {
    if (!reviewForm || !user) return;
    await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...reviewForm, clientId: user.id, clientName: user.name, agencyId: 'agency-1' }),
    });
    setReviewForm(null);
  };

  return (
    <div className="portal-page">
      {reviewForm && (
        <div className="modal-overlay" onClick={() => setReviewForm(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Review {reviewForm.agencyName}</h2>
              <button className="modal-close" onClick={() => setReviewForm(null)}>×</button>
            </div>
            <div className="form-group">
              <label>Star rating</label>
              <div className="star-picker">
                {[1, 2, 3, 4, 5].map(s => (
                  <button
                    key={s}
                    className={`star-btn ${reviewForm.rating >= s ? 'filled' : ''}`}
                    onClick={() => setReviewForm({ ...reviewForm, rating: s })}
                  >★</button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Your review</label>
              <textarea className="form-input" rows={5} placeholder="How was your experience with this agency?" value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={() => setReviewForm(null)}>Cancel</button>
              <button className="btn-primary" onClick={submitReview}>Submit Review ⭐</button>
            </div>
          </div>
        </div>
      )}

      <div className="page-header">
        <div>
          <h1>Reviews</h1>
          <p>Share feedback on completed projects to help other clients.</p>
        </div>
      </div>

      <div className="tab-row">
        <button className={`tab-btn ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>
          Pending Reviews <span className="tab-count">{pendingReviews.length}</span>
        </button>
        <button className={`tab-btn ${tab === 'submitted' ? 'active' : ''}`} onClick={() => setTab('submitted')}>
          Submitted
        </button>
      </div>

      {tab === 'pending' && (
        pendingReviews.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">⭐</span>
            <h3>No pending reviews</h3>
            <p>Reviews for completed orders will appear here.</p>
          </div>
        ) : (
          <div className="order-list">
            {pendingReviews.map(p => (
              <div key={p.orderId} className="order-card">
                <div className="order-card-left">
                  <div className="order-title">{p.serviceTitle}</div>
                  <div className="order-meta"><span>Agency: <strong>{p.agencyName}</strong></span></div>
                </div>
                <div className="order-card-right">
                  <button className="btn-primary" onClick={() => setReviewForm({ orderId: p.orderId, agencyName: p.agencyName, rating: 5, comment: '' })}>
                    ⭐ Leave Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {tab === 'submitted' && (
        <div className="empty-state">
          <span className="empty-icon">✅</span>
          <h3>No reviews submitted yet</h3>
        </div>
      )}
    </div>
  );
}

// ─── Agency: Reviews Received ────────────────────────────────────────────────

export function AgencyReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<{ id: string; clientName: string; agencyName: string; rating: number; comment: string; createdAt: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/reviews?agencyId=${user.id}`)
      .then(r => r.json())
      .then(json => { setReviews(json.reviews || []); setLoading(false); });
  }, [user]);

  const avg = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '—';

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Client Reviews</h1>
          <p>Feedback from clients on your completed projects.</p>
        </div>
        <div className="kpi-row">
          <div className="mini-kpi"><span>⭐ {avg}</span><label>Avg Rating</label></div>
          <div className="mini-kpi"><span>{reviews.length}</span><label>Total Reviews</label></div>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading reviews…</div>
      ) : reviews.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">⭐</span>
          <h3>No reviews yet</h3>
          <p>Complete orders and ask clients to leave feedback.</p>
        </div>
      ) : (
        <div className="review-list">
          {reviews.map(r => (
            <div key={r.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-avatar">{r.clientName.charAt(0)}</div>
                <div>
                  <strong>{r.clientName}</strong>
                  <div className="star-display">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                </div>
                <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="review-comment">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
