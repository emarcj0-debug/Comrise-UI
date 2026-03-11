import React, { useState, useMemo } from 'react';
import { hiringPipeline } from '../data/demoData';

const statusColors = {
  'In Progress': { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
  'On Hold': { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
  'Completed': { bg: 'bg-green-50', text: 'text-green-600', dot: 'bg-green-500' },
  'New': { bg: 'bg-purple-50', text: 'text-purple-600', dot: 'bg-purple-500' },
};

export default function HiringTable({ showToast, onNavigate }) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [hoveredRow, setHoveredRow] = useState(null);

  const departments = ['All', ...new Set(hiringPipeline.map(j => j.department))];
  const statuses = ['All', ...new Set(hiringPipeline.map(j => j.status))];

  const handleSort = (col) => {
    if (sortBy === col) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    let data = [...hiringPipeline];
    if (deptFilter !== 'All') data = data.filter(j => j.department === deptFilter);
    if (statusFilter !== 'All') data = data.filter(j => j.status === statusFilter);
    if (sortBy) {
      data.sort((a, b) => {
        const av = a[sortBy], bv = b[sortBy];
        const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return data;
  }, [deptFilter, statusFilter, sortBy, sortDir]);

  const SortIcon = ({ col }) => (
    <svg className={`w-3 h-3 ml-1 inline transition ${sortBy === col ? 'text-blue-500' : 'text-gray-300'}`}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points={sortBy === col && sortDir === 'desc' ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
    </svg>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between p-5 pb-0">
        <h3 className="text-base font-semibold text-gray-900">Hiring Pipeline</h3>
        <div className="flex items-center gap-2">
          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
            className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            {departments.map(d => <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            {statuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
      </div>
      <div className="p-5">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                {[
                  { key: 'title', label: 'Position' },
                  { key: 'department', label: 'Department' },
                  { key: 'applied', label: 'Applied' },
                  { key: 'phone', label: 'Phone Screen' },
                  { key: 'interview', label: 'Interview' },
                  { key: 'offered', label: 'Offered' },
                  { key: 'status', label: 'Status' },
                ].map(col => (
                  <th key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider pb-3 cursor-pointer hover:text-gray-600 transition select-none">
                    {col.label}<SortIcon col={col.key} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-sm text-gray-400">No results match your filters</td></tr>
              ) : (
                filtered.map((job, i) => {
                  const sc = statusColors[job.status] || statusColors['New'];
                  return (
                    <tr key={i}
                      onMouseEnter={() => setHoveredRow(i)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className={`border-t border-gray-50 transition-colors ${hoveredRow === i ? 'bg-blue-50/30' : ''}`}>
                      <td className="py-3 pr-4">
                        <span className="text-sm font-medium text-gray-900 hover:text-blue-600 cursor-pointer transition"
                          onClick={() => { showToast(`Viewing: ${job.title}`, 'info'); }}>{job.title}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-600 rounded-md">{job.department}</span>
                      </td>
                      <td className="py-3 pr-4 text-sm text-gray-600 font-medium">{job.applied}</td>
                      <td className="py-3 pr-4 text-sm text-gray-600 font-medium">{job.phone}</td>
                      <td className="py-3 pr-4 text-sm text-gray-600 font-medium">{job.interview}</td>
                      <td className="py-3 pr-4 text-sm text-gray-600 font-medium">{job.offered}</td>
                      <td className="py-3">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400">{filtered.length} of {hiringPipeline.length} positions</span>
          <button onClick={() => onNavigate('recruitment')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition active:scale-95">
            VIEW ALL
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
