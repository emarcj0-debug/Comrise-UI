import React, { useState, useMemo } from 'react';
import { jobListings } from '../data/demoData';
import Modal from './Modal';

const statusColors = {
  'Active': { bg: 'bg-green-50', text: 'text-green-600', dot: 'bg-green-500' },
  'Draft': { bg: 'bg-gray-50', text: 'text-gray-600', dot: 'bg-gray-400' },
  'Closed': { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500' },
  'On Hold': { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
};

export default function JobsView({ showToast }) {
  const [jobs, setJobs] = useState(jobListings.map(j => ({ ...j })));
  const [viewMode, setViewMode] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showPostJob, setShowPostJob] = useState(false);
  const [showDetail, setShowDetail] = useState(null);
  const [newJob, setNewJob] = useState({ title: '', department: '', location: '', type: 'Full-time', status: 'Active' });

  const statusCounts = useMemo(() => {
    const counts = { All: jobs.length };
    jobs.forEach(j => { counts[j.status] = (counts[j.status] || 0) + 1; });
    return counts;
  }, [jobs]);

  const filtered = useMemo(() => {
    let data = jobs;
    if (statusFilter !== 'All') data = data.filter(j => j.status === statusFilter);
    if (search) data = data.filter(j =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase())
    );
    return data;
  }, [jobs, statusFilter, search]);

  const postJob = () => {
    if (!newJob.title.trim() || !newJob.department.trim()) return;
    const job = { ...newJob, id: Date.now(), applicants: 0, posted: 'Just now', salary: 'TBD' };
    setJobs(prev => [job, ...prev]);
    showToast(`Job "${newJob.title}" posted!`);
    setNewJob({ title: '', department: '', location: '', type: 'Full-time', status: 'Active' });
    setShowPostJob(false);
  };

  const toggleStatus = (id, newStatus) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: newStatus } : j));
    showToast(`Job status updated to ${newStatus}`);
  };

  const deleteJob = (id) => {
    const job = jobs.find(j => j.id === id);
    setJobs(prev => prev.filter(j => j.id !== id));
    showToast(`"${job?.title}" deleted`, 'error');
    setShowDetail(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Jobs</h2>
          <p className="text-sm text-gray-500">{jobs.length} total positions</p>
        </div>
        <button onClick={() => setShowPostJob(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Post New Job
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-6 mb-5 border-b border-gray-100 pb-3">
        {['All', 'Active', 'Draft', 'Closed', 'On Hold'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`text-sm font-medium pb-2 border-b-2 transition ${statusFilter === s ? 'text-blue-600 border-blue-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
            {s} <span className="text-xs ml-1 text-gray-400">({statusCounts[s] || 0})</span>
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs..."
              className="pl-9 pr-3 py-2 text-sm bg-white border border-gray-200 rounded-xl w-56 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          </div>
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            <button onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            </button>
            <button onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-3 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <p className="text-sm">No jobs match your search</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(job => {
            const sc = statusColors[job.status] || statusColors['Active'];
            return (
              <div key={job.id} onClick={() => setShowDetail(job)}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-blue-100 transition cursor-pointer group">
                <div className="flex items-start justify-between mb-3">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />{job.status}
                  </span>
                  <span className="text-xs text-gray-400">{job.posted}</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition">{job.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{job.department}</p>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                    {job.applicants} applicants
                  </span>
                </div>
                {job.salary && <p className="text-xs font-medium text-gray-600 mt-2">{job.salary}</p>}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {filtered.map((job, i) => {
            const sc = statusColors[job.status] || statusColors['Active'];
            return (
              <div key={job.id} onClick={() => setShowDetail(job)}
                className={`flex items-center gap-4 px-5 py-4 hover:bg-blue-50/30 cursor-pointer transition ${i > 0 ? 'border-t border-gray-50' : ''}`}>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900">{job.title}</h3>
                  <p className="text-xs text-gray-500">{job.department} · {job.location}</p>
                </div>
                <span className="text-xs text-gray-400">{job.applicants} applicants</span>
                <span className="text-xs text-gray-400">{job.posted}</span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />{job.status}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Post Job Modal */}
      <Modal isOpen={showPostJob} onClose={() => setShowPostJob(false)} title="Post New Job" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
            <input value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
              <input value={newJob.department} onChange={(e) => setNewJob({ ...newJob, department: e.target.value })}
                placeholder="e.g. Engineering"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                placeholder="e.g. New York, NY"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select value={newJob.type} onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={newJob.status} onChange={(e) => setNewJob({ ...newJob, status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>Active</option><option>Draft</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setShowPostJob(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={postJob} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Post Job</button>
          </div>
        </div>
      </Modal>

      {/* Job Detail Modal */}
      <Modal isOpen={!!showDetail} onClose={() => setShowDetail(null)} title={showDetail?.title || ''} size="lg">
        {showDetail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-gray-400">Department</p><p className="text-sm font-medium text-gray-900">{showDetail.department}</p></div>
              <div><p className="text-xs text-gray-400">Location</p><p className="text-sm font-medium text-gray-900">{showDetail.location}</p></div>
              <div><p className="text-xs text-gray-400">Applicants</p><p className="text-sm font-medium text-gray-900">{showDetail.applicants}</p></div>
              <div><p className="text-xs text-gray-400">Posted</p><p className="text-sm font-medium text-gray-900">{showDetail.posted}</p></div>
              {showDetail.salary && <div><p className="text-xs text-gray-400">Salary</p><p className="text-sm font-medium text-gray-900">{showDetail.salary}</p></div>}
              <div><p className="text-xs text-gray-400">Status</p><p className="text-sm font-medium text-gray-900">{showDetail.status}</p></div>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500 mr-2">Change status:</span>
              {['Active', 'On Hold', 'Closed', 'Draft'].filter(s => s !== showDetail.status).map(s => (
                <button key={s} onClick={() => { toggleStatus(showDetail.id, s); setShowDetail({ ...showDetail, status: s }); }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition ${statusColors[s]?.bg} ${statusColors[s]?.text} border-current/20 hover:opacity-80`}>
                  {s}
                </button>
              ))}
              <button onClick={() => deleteJob(showDetail.id)}
                className="ml-auto px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition">Delete</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
