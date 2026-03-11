import React, { useState } from 'react';
import { settingsData } from '../data/demoData';

export default function SettingsView({ showToast }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [profile, setProfile] = useState({
    name: settingsData.profile?.name || 'Ammar D.',
    email: settingsData.profile?.email || 'ammar@comrise.com',
    phone: settingsData.profile?.phone || '+1 (555) 123-4567',
    role: settingsData.profile?.role || 'HR Manager',
    bio: settingsData.profile?.bio || 'Experienced HR professional passionate about connecting top talent with great opportunities.',
  });
  const [notifications, setNotifications] = useState({
    email: settingsData.notifications?.email ?? true,
    push: settingsData.notifications?.push ?? true,
    sms: settingsData.notifications?.sms ?? false,
    weekly: settingsData.notifications?.weekly ?? true,
    mentions: true,
    updates: true,
  });
  const [integrations, setIntegrations] = useState({
    slack: settingsData.integrations?.slack ?? true,
    google: settingsData.integrations?.google ?? true,
    linkedin: settingsData.integrations?.linkedin ?? false,
    teams: false,
    zoom: true,
  });
  const [password, setPassword] = useState({ current: '', new: '', confirm: '' });
  const [twoFA, setTwoFA] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = (section) => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showToast(`${section} saved successfully!`);
    }, 500);
  };

  const sections = [
    { key: 'profile', label: 'Profile', icon: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8' },
    { key: 'notifications', label: 'Notifications', icon: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0' },
    { key: 'integrations', label: 'Integrations', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
    { key: 'security', label: 'Security', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
    { key: 'appearance', label: 'Appearance', icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' },
  ];

  const Toggle = ({ checked, onChange }) => (
    <button onClick={onChange}
      className={`relative w-10 h-5.5 rounded-full transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-200'}`}>
      <div className={`absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`}
        style={{ width: 18, height: 18, top: 2, transform: checked ? 'translateX(20px)' : 'translateX(2px)' }} />
    </button>
  );

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-500">Manage your account preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Nav */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 sticky top-24">
            {sections.map(s => (
              <button key={s.key} onClick={() => setActiveSection(s.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${activeSection === s.key ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={s.icon}/></svg>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-2xl">
          {/* Profile Section */}
          {activeSection === 'profile' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                  {profile.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <button onClick={() => showToast('Photo upload coming soon', 'info')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium">Change Photo</button>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG or GIF. Max 2MB</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                    <input value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 resize-none" />
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <button onClick={() => handleSave('Profile')} disabled={saving}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* Notifications Section */}
          {activeSection === 'notifications' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
              <div className="space-y-5">
                {[
                  { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                  { key: 'push', label: 'Push Notifications', desc: 'Receive push notifications in browser' },
                  { key: 'sms', label: 'SMS Notifications', desc: 'Receive text message alerts' },
                  { key: 'weekly', label: 'Weekly Digest', desc: 'Get a weekly summary email' },
                  { key: 'mentions', label: 'Mentions', desc: 'Get notified when someone mentions you' },
                  { key: 'updates', label: 'Product Updates', desc: 'Receive product update announcements' },
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{n.label}</p>
                      <p className="text-xs text-gray-400">{n.desc}</p>
                    </div>
                    <Toggle checked={notifications[n.key]} onChange={() => {
                      setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }));
                      showToast(`${n.label} ${notifications[n.key] ? 'disabled' : 'enabled'}`, 'info');
                    }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-6 pt-4 border-t border-gray-100">
                <button onClick={() => handleSave('Notifications')} disabled={saving}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 disabled:opacity-50">
                  {saving ? 'Saving...' : 'Save Preferences'}
                </button>
              </div>
            </div>
          )}

          {/* Integrations Section */}
          {activeSection === 'integrations' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Connected Services</h3>
              <div className="space-y-4">
                {[
                  { key: 'slack', name: 'Slack', desc: 'Get notifications in Slack channels', color: 'bg-purple-100 text-purple-600' },
                  { key: 'google', name: 'Google Calendar', desc: 'Sync interviews with Google Calendar', color: 'bg-blue-100 text-blue-600' },
                  { key: 'linkedin', name: 'LinkedIn', desc: 'Import candidates from LinkedIn', color: 'bg-sky-100 text-sky-600' },
                  { key: 'teams', name: 'Microsoft Teams', desc: 'Schedule meetings via Teams', color: 'bg-indigo-100 text-indigo-600' },
                  { key: 'zoom', name: 'Zoom', desc: 'Create interview rooms automatically', color: 'bg-blue-100 text-blue-600' },
                ].map(i => (
                  <div key={i.key} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${i.color} flex items-center justify-center text-sm font-bold`}>
                        {i.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{i.name}</p>
                        <p className="text-xs text-gray-400">{i.desc}</p>
                      </div>
                    </div>
                    <button onClick={() => {
                      setIntegrations(prev => ({ ...prev, [i.key]: !prev[i.key] }));
                      showToast(`${i.name} ${integrations[i.key] ? 'disconnected' : 'connected'}`, integrations[i.key] ? 'error' : 'success');
                    }}
                      className={`px-4 py-1.5 text-xs font-medium rounded-lg transition ${integrations[i.key] ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                      {integrations[i.key] ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Section */}
          {activeSection === 'security' && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Change Password</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input type="password" value={password.current} onChange={(e) => setPassword({ ...password, current: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input type="password" value={password.new} onChange={(e) => setPassword({ ...password, new: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <input type="password" value={password.confirm} onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button onClick={() => {
                    if (!password.current || !password.new) return showToast('Please fill all fields', 'error');
                    if (password.new !== password.confirm) return showToast('Passwords do not match', 'error');
                    showToast('Password updated successfully!');
                    setPassword({ current: '', new: '', confirm: '' });
                  }} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95">
                    Update Password
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Two-Factor Authentication</h3>
                    <p className="text-xs text-gray-400 mt-1">Add an extra layer of security to your account</p>
                  </div>
                  <button onClick={() => { setTwoFA(!twoFA); showToast(twoFA ? '2FA disabled' : '2FA enabled!', twoFA ? 'error' : 'success'); }}
                    className={`px-4 py-2 text-xs font-medium rounded-xl transition ${twoFA ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                    {twoFA ? 'Disable 2FA' : 'Enable 2FA'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Section */}
          {activeSection === 'appearance' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Appearance</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-3">Theme</p>
                  <div className="flex gap-3">
                    {[
                      { name: 'Light', active: true, bg: 'bg-white border-blue-300 ring-1 ring-blue-100' },
                      { name: 'Dark', active: false, bg: 'bg-gray-900' },
                      { name: 'System', active: false, bg: 'bg-gradient-to-r from-white to-gray-900' },
                    ].map(t => (
                      <button key={t.name} onClick={() => showToast(`${t.name} theme applied`, 'info')}
                        className={`w-24 h-16 rounded-xl border ${t.active ? t.bg : 'border-gray-200 hover:border-gray-300'} transition flex items-end p-2`}>
                        <span className={`text-xs font-medium ${t.name === 'Dark' ? 'text-white' : 'text-gray-600'}`}>{t.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-3">Accent Color</p>
                  <div className="flex gap-2">
                    {['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-rose-500', 'bg-amber-500', 'bg-teal-500'].map((c, i) => (
                      <button key={i} onClick={() => showToast('Accent color updated', 'info')}
                        className={`w-8 h-8 rounded-full ${c} ${i === 0 ? 'ring-2 ring-offset-2 ring-blue-500' : ''} hover:scale-110 transition`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
