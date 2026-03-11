import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { jobsSummary } from '../data/demoData';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444'];

export default function JobsSummary({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const data = [
    { name: 'Active', value: jobsSummary.active, color: COLORS[0] },
    { name: 'Closed', value: jobsSummary.closed, color: COLORS[1] },
    { name: 'On Hold', value: jobsSummary.onHold, color: COLORS[2] },
    { name: 'Draft', value: jobsSummary.draft, color: COLORS[3] },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Jobs Summary</h3>
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400">
              <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 w-40 z-50">
              <button onClick={() => { onNavigate('recruitment'); setMenuOpen(false); }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">View All Jobs</button>
              <button onClick={() => { onNavigate('reports'); setMenuOpen(false); }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition">View Reports</button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center mb-4">
        <div className="relative w-44 h-44">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={3} dataKey="value"
                onMouseEnter={(_, i) => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} opacity={hovered !== null && hovered !== i ? 0.4 : 1}
                    style={{ transition: 'opacity 0.2s', cursor: 'pointer' }} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-gray-900">{hovered !== null ? data[hovered].value : jobsSummary.total}</span>
            <span className="text-xs text-gray-400">{hovered !== null ? data[hovered].name : 'Total'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {data.map((item, i) => (
          <button key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onNavigate('recruitment')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${hovered === i ? 'bg-gray-50' : ''}`}>
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <div className="text-left">
              <p className="text-xs text-gray-400">{item.name}</p>
              <p className="text-sm font-semibold text-gray-900">{item.value}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
