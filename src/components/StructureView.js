import React, { useState } from 'react';
import { orgStructure } from '../data/demoData';

export default function StructureView({ showToast }) {
  const [expandedDept, setExpandedDept] = useState(null);
  const [viewMode, setViewMode] = useState('chart');

  const toggleDept = (name) => {
    setExpandedDept(prev => prev === name ? null : name);
  };

  const totalEmployees = orgStructure.reduce((sum, d) => sum + (d.headcount || d.teams?.reduce((s, t) => s + (t.members || 0), 0) || 0), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Organization Structure</h2>
          <p className="text-sm text-gray-500">{orgStructure.length} departments · {totalEmployees} employees</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            {['chart', 'list'].map(v => (
              <button key={v} onClick={() => setViewMode(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition capitalize ${viewMode === v ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
                {v}
              </button>
            ))}
          </div>
          <button onClick={() => showToast('Structure exported!')}
            className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition active:scale-95">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Departments', value: orgStructure.length, gradient: 'from-blue-500 to-blue-600' },
          { label: 'Total Employees', value: totalEmployees, gradient: 'from-green-500 to-green-600' },
          { label: 'Avg Team Size', value: totalEmployees > 0 ? Math.round(totalEmployees / orgStructure.length) : 0, gradient: 'from-purple-500 to-purple-600' },
          { label: 'Open Positions', value: 12, gradient: 'from-amber-500 to-amber-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <div className={`w-full h-1 mt-3 rounded-full bg-gradient-to-r ${s.gradient} opacity-50`} />
          </div>
        ))}
      </div>

      {viewMode === 'chart' ? (
        <>
          {/* CEO Node */}
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-5 text-center text-white shadow-lg min-w-[200px] cursor-pointer hover:scale-105 transition-transform"
              onClick={() => showToast('CEO: Robert Chen', 'info')}>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold mx-auto mb-2">RC</div>
              <h3 className="font-semibold">Robert Chen</h3>
              <p className="text-xs text-blue-200">Chief Executive Officer</p>
            </div>
          </div>
          <div className="flex justify-center mb-6">
            <div className="w-px h-8 bg-gray-300" />
          </div>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {orgStructure.map((dept, i) => (
              <div key={i}
                onClick={() => toggleDept(dept.name)}
                className={`bg-white rounded-2xl border shadow-sm p-5 cursor-pointer transition-all ${expandedDept === dept.name ? 'border-blue-200 shadow-md ring-1 ring-blue-100' : 'border-gray-100 hover:shadow-md hover:border-blue-100'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${['from-blue-500 to-blue-600', 'from-green-500 to-green-600', 'from-purple-500 to-purple-600', 'from-orange-500 to-orange-600', 'from-pink-500 to-pink-600', 'from-teal-500 to-teal-600'][i % 6]} flex items-center justify-center text-white text-sm font-bold`}>
                    {dept.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-gray-900">{dept.name}</h3>
                    <p className="text-xs text-gray-400">{dept.head || 'Department Head'}</p>
                  </div>
                  <svg className={`w-4 h-4 text-gray-400 transition-transform ${expandedDept === dept.name ? 'rotate-180' : ''}`}
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>{dept.headcount || dept.teams?.reduce((s, t) => s + (t.members || 0), 0) || 0} members</span>
                  <span>{dept.teams?.length || 0} teams</span>
                  {dept.budget && <span className="text-green-600 font-medium">{dept.budget}</span>}
                </div>
                {expandedDept === dept.name && dept.teams && (
                  <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
                    {dept.teams.map((team, j) => (
                      <div key={j} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-blue-50 transition">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{team.name}</p>
                          <p className="text-xs text-gray-400">{team.lead || 'Team Lead'}</p>
                        </div>
                        <span className="text-xs text-gray-500">{team.members || 0} members</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Department</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Head</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Teams</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Headcount</th>
                <th className="text-[11px] font-semibold text-gray-400 uppercase p-4">Budget</th>
              </tr>
            </thead>
            <tbody>
              {orgStructure.map((dept, i) => (
                <tr key={i} onClick={() => toggleDept(dept.name)}
                  className="border-t border-gray-50 hover:bg-blue-50/30 cursor-pointer transition">
                  <td className="p-4 text-sm font-medium text-gray-900">{dept.name}</td>
                  <td className="p-4 text-sm text-gray-600">{dept.head || 'TBD'}</td>
                  <td className="p-4 text-sm text-gray-600">{dept.teams?.length || 0}</td>
                  <td className="p-4 text-sm text-gray-600">{dept.headcount || dept.teams?.reduce((s, t) => s + (t.members || 0), 0) || 0}</td>
                  <td className="p-4 text-sm text-gray-600 font-medium">{dept.budget || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
