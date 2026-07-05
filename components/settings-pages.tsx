'use client';

import React, { useState } from 'react';
import { useAuth } from '@/components/auth-context';

// ─── Client Settings ─────────────────────────────────────────────────────────

export function ClientSettingsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'profile' | 'security' | 'notifications' | 'billing'>('profile');
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '', phone: '', company: '', timezone: 'UTC' });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Account Settings</h1>
          <p>Manage your profile, security, and notification preferences.</p>
        </div>
        {saved && <div className="toast-success">✅ Changes saved!</div>}
      </div>

      <div className="settings-layout">
        <div className="settings-nav">
          {([
            { id: 'profile', icon: '👤', label: 'Profile' },
            { id: 'security', icon: '🔒', label: 'Security' },
            { id: 'notifications', icon: '🔔', label: 'Notifications' },
            { id: 'billing', icon: '💳', label: 'Billing' },
          ] as const).map(item => (
            <button key={item.id} className={`settings-nav-item ${tab === item.id ? 'active' : ''}`} onClick={() => setTab(item.id)}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        <div className="settings-content">
          {tab === 'profile' && (
            <div className="settings-panel">
              <h2>Profile Information</h2>
              <div className="avatar-section">
                <div className="settings-avatar">{profile.name.charAt(0)}</div>
                <button className="btn-outline-sm">Change Photo</button>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Full name</label>
                  <input type="text" className="form-input" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email address</label>
                  <input type="email" className="form-input" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone number</label>
                  <input type="tel" className="form-input" placeholder="+1 (555) 000-0000" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input type="text" className="form-input" placeholder="Your company name" value={profile.company} onChange={e => setProfile({ ...profile, company: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Timezone</label>
                <select className="form-input" value={profile.timezone} onChange={e => setProfile({ ...profile, timezone: e.target.value })}>
                  <option>UTC</option>
                  <option>America/New_York</option>
                  <option>America/Los_Angeles</option>
                  <option>Europe/London</option>
                  <option>Europe/Berlin</option>
                  <option>Asia/Kolkata</option>
                  <option>Asia/Singapore</option>
                  <option>Australia/Sydney</option>
                </select>
              </div>
              <button className="btn-primary" onClick={handleSave}>Save Changes</button>
            </div>
          )}

          {tab === 'security' && (
            <div className="settings-panel">
              <h2>Security</h2>
              <div className="security-section">
                <h3>Change Password</h3>
                <div className="form-group">
                  <label>Current password</label>
                  <input type="password" className="form-input" placeholder="••••••••" />
                </div>
                <div className="form-group">
                  <label>New password</label>
                  <input type="password" className="form-input" placeholder="Min. 8 characters" />
                </div>
                <div className="form-group">
                  <label>Confirm new password</label>
                  <input type="password" className="form-input" placeholder="••••••••" />
                </div>
                <button className="btn-primary">Update Password</button>
              </div>
              <div className="security-section">
                <h3>Two-Factor Authentication</h3>
                <div className="security-row">
                  <div>
                    <strong>Authenticator app</strong>
                    <p className="hint">Use Google Authenticator or Authy for 2FA codes.</p>
                  </div>
                  <button className="btn-outline">Enable 2FA</button>
                </div>
              </div>
              <div className="security-section danger-zone">
                <h3>Danger Zone</h3>
                <div className="security-row">
                  <div>
                    <strong>Delete account</strong>
                    <p className="hint">Permanently delete your account and all associated data.</p>
                  </div>
                  <button className="btn-danger">Delete Account</button>
                </div>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="settings-panel">
              <h2>Notification Preferences</h2>
              {[
                { id: 'n1', label: 'Order updates', desc: 'Status changes, deliveries, and milestones' },
                { id: 'n2', label: 'New proposals', desc: 'When agencies respond to your requests' },
                { id: 'n3', label: 'Messages', desc: 'New messages from agencies' },
                { id: 'n4', label: 'Payment receipts', desc: 'Invoices and payment confirmations' },
                { id: 'n5', label: 'Platform updates', desc: 'New features and announcements' },
                { id: 'n6', label: 'Weekly digest', desc: 'A summary of platform activity' },
              ].map(n => (
                <div key={n.id} className="notif-row">
                  <div>
                    <strong>{n.label}</strong>
                    <p className="hint">{n.desc}</p>
                  </div>
                  <div className="notif-toggles">
                    <label className="toggle-label">Email<input type="checkbox" defaultChecked /></label>
                    <label className="toggle-label">Push<input type="checkbox" /></label>
                  </div>
                </div>
              ))}
              <button className="btn-primary" onClick={handleSave}>Save Preferences</button>
            </div>
          )}

          {tab === 'billing' && (
            <div className="settings-panel">
              <h2>Billing Information</h2>
              <div className="info-box">💳 Payment methods and billing history are managed in <a href="/client/wallet" className="link">Wallet & Payments</a>.</div>
              <div className="form-group">
                <label>Billing email</label>
                <input type="email" className="form-input" value={profile.email} readOnly />
              </div>
              <div className="form-group">
                <label>VAT / Tax ID (optional)</label>
                <input type="text" className="form-input" placeholder="For invoice purposes" />
              </div>
              <div className="form-group">
                <label>Billing address</label>
                <textarea className="form-input" rows={3} placeholder="Company address for invoices" />
              </div>
              <button className="btn-primary" onClick={handleSave}>Save Billing Info</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Agency Settings ─────────────────────────────────────────────────────────

export function AgencySettingsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'account' | 'security' | 'notifications' | 'integrations'>('account');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="portal-page">
      <div className="page-header">
        <div>
          <h1>Agency Settings</h1>
          <p>Manage security, notifications, and connected tools.</p>
        </div>
        {saved && <div className="toast-success">✅ Changes saved!</div>}
      </div>

      <div className="settings-layout">
        <div className="settings-nav">
          {([
            { id: 'account', icon: '🏢', label: 'Account' },
            { id: 'security', icon: '🔒', label: 'Security' },
            { id: 'notifications', icon: '🔔', label: 'Notifications' },
            { id: 'integrations', icon: '🔗', label: 'Integrations' },
          ] as const).map(item => (
            <button key={item.id} className={`settings-nav-item ${tab === item.id ? 'active' : ''}`} onClick={() => setTab(item.id)}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        <div className="settings-content">
          {tab === 'account' && (
            <div className="settings-panel">
              <h2>Account Details</h2>
              <div className="form-group">
                <label>Display name</label>
                <input type="text" className="form-input" defaultValue={user?.name} />
              </div>
              <div className="form-group">
                <label>Login email</label>
                <input type="email" className="form-input" defaultValue={user?.email} />
              </div>
              <div className="form-group">
                <label>Account language</label>
                <select className="form-input">
                  <option>English (US)</option>
                  <option>English (UK)</option>
                  <option>Español</option>
                  <option>Français</option>
                  <option>Deutsch</option>
                </select>
              </div>
              <button className="btn-primary" onClick={handleSave}>Save</button>
            </div>
          )}

          {tab === 'security' && (
            <div className="settings-panel">
              <h2>Security</h2>
              <div className="security-section">
                <h3>Change Password</h3>
                <div className="form-group"><label>Current password</label><input type="password" className="form-input" placeholder="••••••••" /></div>
                <div className="form-group"><label>New password</label><input type="password" className="form-input" placeholder="Min. 8 characters" /></div>
                <div className="form-group"><label>Confirm</label><input type="password" className="form-input" placeholder="••••••••" /></div>
                <button className="btn-primary">Update Password</button>
              </div>
              <div className="security-section">
                <h3>Active Sessions</h3>
                <div className="session-item">
                  <span>💻 Windows · Chrome · New York, US</span>
                  <span className="text-green">Current</span>
                </div>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="settings-panel">
              <h2>Notification Preferences</h2>
              {[
                { id: 'on1', label: 'New orders', desc: 'When a client purchases your service' },
                { id: 'on2', label: 'Order updates', desc: 'Status changes and client messages' },
                { id: 'on3', label: 'Proposal responses', desc: 'When a client accepts or rejects your bid' },
                { id: 'on4', label: 'Payout notifications', desc: 'When funds are released' },
                { id: 'on5', label: 'New reviews', desc: 'When a client leaves a review' },
                { id: 'on6', label: 'Verification updates', desc: 'Status changes on your KYB application' },
              ].map(n => (
                <div key={n.id} className="notif-row">
                  <div>
                    <strong>{n.label}</strong>
                    <p className="hint">{n.desc}</p>
                  </div>
                  <div className="notif-toggles">
                    <label className="toggle-label">Email<input type="checkbox" defaultChecked /></label>
                    <label className="toggle-label">Push<input type="checkbox" /></label>
                  </div>
                </div>
              ))}
              <button className="btn-primary" onClick={handleSave}>Save Preferences</button>
            </div>
          )}

          {tab === 'integrations' && (
            <div className="settings-panel">
              <h2>Connected Integrations</h2>
              {[
                { name: 'Slack', desc: 'Get order notifications in Slack', icon: '💬', connected: false },
                { name: 'Stripe', desc: 'Payouts to your bank account', icon: '💳', connected: true },
                { name: 'Notion', desc: 'Sync project briefs to Notion', icon: '📓', connected: false },
                { name: 'Google Calendar', desc: 'Sync milestones and deadlines', icon: '📅', connected: false },
                { name: 'Zapier', desc: 'Automate your agency workflow', icon: '⚡', connected: false },
              ].map(int => (
                <div key={int.name} className="integration-row">
                  <span className="integration-icon">{int.icon}</span>
                  <div className="integration-info">
                    <strong>{int.name}</strong>
                    <p className="hint">{int.desc}</p>
                  </div>
                  <button className={int.connected ? 'btn-outline' : 'btn-primary-sm'}>
                    {int.connected ? '✅ Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
