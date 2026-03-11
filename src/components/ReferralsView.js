import React, { useState, useMemo } from 'react';
import { referrals } from '../data/demoData';
import Modal from './Modal';

const statusColors = {
  'New': { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
  'In Progress': { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
  'Hired': { bg: 'bg-green-50', text: 'text-green-600', dot: 'bg-green-500' },
  'Rejected': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
  'Interview': { bg: 'bg-purple-50', text: 'text-purple-600', dot: 'bg-purple-500' },
};

export default function ReferralsView({ showToast }) {
  const [refData, setRefData] = useState(referrals.map(r => ({ ...r })));
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showDetail, setShowDetail] = useState(null);
  const [newRef, setNewRef] = useState({ name: '', position: '', referredBy: '', email: '' });

  const stats = useMemo(() => ({
    total: refData.length,
    hired: refData.filter(r => r.status === 'Hired').length,
    pending: refData.filter(r => r.status === 'New' || r.status === 'In Progress' || r.status === 'Interview').length,
    rejected: refData.filter(r => r.status === 'Rejected').length,
  }), [refData]);

  const filtered = useMemo(() => {
    let data = refData;
    if (filter !== 'All') data = data.filter(r => r.status === filter);
    if (search) data = data.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.position.toLowerCase().includes(search.toLowerCase()) ||
      r.referredBy.toLowerCase().includes(search.toLowerCase())
    );
    return data;
  }, [refData, filter, search]);

  const addReferral = () => {
    if (!newRef.name.trim() || !newRef.position.trim()) return;
    setRefData(prev => [{ ...newRef, id: Date.now(), status: 'New', date: 'Just now' }, ...prev]);
    showToast(`Referral "${newRef.name}" added!`);
    setNewRef({ name: '', position: '', referredBy: '', email: '' });
    setShowAdd(false);
  };

  const updateStatus = (id, status) => {
    setRefData(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Status updated to ${status}`);
    if (showDetail) setShowDetail(prev => ({ ...prev, status }));
  };

  const deleteReferral = (id) => {
    setRefData(prev => prev.filter(r => r.id !== id));
    showToast('Referral removed', 'error');
    setShowDetail(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Referrals</h2>
          <p className="text-sm text-gray-500">Track employee referrals</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          New Referral
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Referrals', value: stats.total, color: 'from-blue-500 to-blue-600', icon: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2' },
          { label: 'Hired', value: stats.hired, color: 'from-green-500 to-green-600', icon: 'M22 11.08V12a10 10 0 11-5.93-9.14 M22 4L12 14.01l-3-3' },
          { label: 'Pending', value: stats.pending, color: 'from-amber-500 to-amber-600', icon: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' },
          { label: 'Rejected', value: stats.rejected, color: 'from-red-500 to-red-600', icon: 'M18 6L6 18M6 6l12 12' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d={s.icon}/></svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline Progress */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Referral Pipeline</h3>
        <div className="flex gap-2 items-center">
          {['New', 'In Progress', 'Interview', 'Hired'].map((stage, i) => {
            const count = refData.filter(r => r.status === stage).length;
            const pct = refData.length > 0 ? (count / refData.length) * 100 : 0;
            return (
              <div key={stage} className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">{stage}</span>
                  <span className="text-xs font-semibold text-gray-700">{count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${['bg-blue-500', 'bg-amber-500', 'bg-purple-500', 'bg-green-500'][i]}`}
                    style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between p-5 pb-0">
          <div className="flex gap-2">
            {['All', 'New', 'In Progress', 'Interview', 'Hired', 'Rejected'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${filter === f ? 'bg-blue-600 text-white' : 'text-gray-500 bg-gray-50 hover:bg-gray-100'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search referrals..."
              className="pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-100 rounded-xl w-52 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
        </div>
        <div className="p-5">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3">Candidate</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3">Position</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3">Referred By</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3">Date</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3">Status</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-sm text-gray-400">No referrals found</td></tr>
              ) : filtered.map((r) => {
                const sc = statusColors[r.status] || statusColors['New'];
                return (
                  <tr key={r.id} className="border-t border-gray-50 hover:bg-blue-50/30 transition cursor-pointer"
                    onClick={() => setShowDetail(r)}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                          {r.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{r.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-sm text-gray-600">{r.position}</td>
                    <td className="py-3 pr-4 text-sm text-gray-600">{r.referredBy}</td>
                    <td className="py-3 pr-4 text-xs text-gray-400">{r.date}</td>
                    <td className="py-3 pr-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />{r.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-300"><polyline points="9 18 15 12 9 6"/></svg>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Referral Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="New Referral" size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Candidate Name *</label>
            <input value={newRef.name} onChange={(e) => setNewRef({ ...newRef, name: e.target.value })}
              placeholder="Full name"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
            <input value={newRef.position} onChange={(e) => setNewRef({ ...newRef, position: e.target.value })}
              placeholder="Position applying for"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Referred By</label>
              <input value={newRef.referredBy} onChange={(e) => setNewRef({ ...newRef, referredBy: e.target.value })}
                placeholder="Employee name"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input value={newRef.email} onChange={(e) => setNewRef({ ...newRef, email: e.target.value })}
                placeholder="candidate@email.com"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={addReferral} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Submit Referral</button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal isOpen={!!showDetail} onClose={() => setShowDetail(null)} title={showDetail?.name || ''} size="md">
        {showDetail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-gray-400">Position</p><p className="text-sm font-medium text-gray-900">{showDetail.position}</p></div>
              <div><p className="text-xs text-gray-400">Referred By</p><p className="text-sm font-medium text-gray-900">{showDetail.referredBy}</p></div>
              <div><p className="text-xs text-gray-400">Date</p><p className="text-sm font-medium text-gray-900">{showDetail.date}</p></div>
              <div><p className="text-xs text-gray-400">Status</p><p className="text-sm font-medium text-gray-900">{showDetail.status}</p></div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {['New', 'In Progress', 'Interview', 'Hired', 'Rejected'].filter(s => s !== showDetail.status).map(s => (
                  <button key={s} onClick={() => updateStatus(showDetail.id, s)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${statusColors[s]?.bg} ${statusColors[s]?.text} hover:opacity-80`}>
                    {s}
                  </button>
                ))}
                <button onClick={() => deleteReferral(showDetail.id)}
                  className="ml-auto px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition">Delete</button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
