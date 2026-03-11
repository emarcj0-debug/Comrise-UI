import React, { useState, useMemo } from 'react';
import { employees } from '../data/demoData';
import Modal from './Modal';

export default function EmployeeView({ showToast }) {
  const [empData, setEmpData] = useState(employees.map(e => ({ ...e })));
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [showAdd, setShowAdd] = useState(false);
  const [showDetail, setShowDetail] = useState(null);
  const [newEmp, setNewEmp] = useState({ name: '', department: '', role: '', email: '', phone: '' });

  const departments = ['All', ...new Set(empData.map(e => e.department))];

  const filtered = useMemo(() => {
    let data = empData;
    if (deptFilter !== 'All') data = data.filter(e => e.department === deptFilter);
    if (statusFilter !== 'All') data = data.filter(e => e.status === statusFilter);
    if (search) data = data.filter(e =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.role.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase())
    );
    return data;
  }, [empData, deptFilter, statusFilter, search]);

  const addEmployee = () => {
    if (!newEmp.name.trim() || !newEmp.department.trim()) return;
    setEmpData(prev => [{ ...newEmp, id: Date.now(), status: 'Active', joined: 'Just now', avatar: newEmp.name.split(' ').map(w => w[0]).join('').slice(0, 2) }, ...prev]);
    showToast(`${newEmp.name} added!`);
    setNewEmp({ name: '', department: '', role: '', email: '', phone: '' });
    setShowAdd(false);
  };

  const toggleStatus = (id) => {
    setEmpData(prev => prev.map(e => e.id === id ? { ...e, status: e.status === 'Active' ? 'Inactive' : 'Active' } : e));
    showToast('Employee status updated');
  };

  const deleteEmployee = (id) => {
    const emp = empData.find(e => e.id === id);
    setEmpData(prev => prev.filter(e => e.id !== id));
    showToast(`${emp?.name} removed`, 'error');
    setShowDetail(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Employees</h2>
          <p className="text-sm text-gray-500">{empData.length} total employees</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { showToast('Employee data exported!'); }}
            className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition active:scale-95">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            Export
          </button>
          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 shadow-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Employee
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employees..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
        </div>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
          {departments.map(d => <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
          <option value="All">All Status</option><option>Active</option><option>Inactive</option>
        </select>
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

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-sm">No employees match your search</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {filtered.map(emp => (
            <div key={emp.id} onClick={() => setShowDetail(emp)}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-blue-100 transition cursor-pointer text-center group">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-lg font-bold mx-auto mb-3">
                {emp.avatar || emp.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition">{emp.name}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{emp.role}</p>
              <p className="text-xs text-gray-400 mt-0.5">{emp.department}</p>
              <span className={`inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${emp.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                {emp.status || 'Active'}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Name</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Role</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Department</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Email</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => (
                <tr key={emp.id} onClick={() => setShowDetail(emp)}
                  className="border-t border-gray-50 hover:bg-blue-50/30 cursor-pointer transition">
                  <td className="p-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                        {emp.avatar || emp.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{emp.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{emp.role}</td>
                  <td className="p-4"><span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-600 rounded-md">{emp.department}</span></td>
                  <td className="p-4 text-sm text-gray-500">{emp.email}</td>
                  <td className="p-4">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${emp.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                      {emp.status || 'Active'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Employee Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Employee" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input value={newEmp.name} onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                placeholder="Full name"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
              <select value={newEmp.department} onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option value="">Select...</option>
                {departments.filter(d => d !== 'All').map(d => <option key={d}>{d}</option>)}
                <option>Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <input value={newEmp.role} onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
              placeholder="e.g. Software Engineer"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input value={newEmp.email} onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                placeholder="email@comrise.com"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input value={newEmp.phone} onChange={(e) => setNewEmp({ ...newEmp, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={addEmployee} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Add Employee</button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal isOpen={!!showDetail} onClose={() => setShowDetail(null)} title={showDetail?.name || ''} size="md">
        {showDetail && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                {showDetail.avatar || showDetail.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{showDetail.name}</h3>
                <p className="text-sm text-gray-500">{showDetail.role}</p>
                <span className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${showDetail.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                  {showDetail.status || 'Active'}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-gray-400">Department</p><p className="text-sm font-medium text-gray-900">{showDetail.department}</p></div>
              <div><p className="text-xs text-gray-400">Email</p><p className="text-sm font-medium text-gray-900">{showDetail.email || 'N/A'}</p></div>
              <div><p className="text-xs text-gray-400">Phone</p><p className="text-sm font-medium text-gray-900">{showDetail.phone || 'N/A'}</p></div>
              <div><p className="text-xs text-gray-400">Joined</p><p className="text-sm font-medium text-gray-900">{showDetail.joined || 'N/A'}</p></div>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <button onClick={() => { toggleStatus(showDetail.id); setShowDetail({ ...showDetail, status: showDetail.status === 'Active' ? 'Inactive' : 'Active' }); }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${showDetail.status === 'Active' ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                {showDetail.status === 'Active' ? 'Deactivate' : 'Activate'}
              </button>
              <button onClick={() => { showToast(`Email sent to ${showDetail.name}`, 'info'); }}
                className="px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition">Send Email</button>
              <button onClick={() => deleteEmployee(showDetail.id)}
                className="ml-auto px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition">Remove</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
