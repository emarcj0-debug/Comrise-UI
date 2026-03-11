import React, { useState } from 'react';
import { employeeTeams } from '../data/demoData';

const barColors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];

export default function EmployeePanel({ onNavigate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Team Members</h3>
        <button onClick={() => onNavigate('employee')}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition active:scale-95">
          VIEW ALL
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      <div className="space-y-3">
        {employeeTeams.map((team, i) => (
          <div key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onNavigate('employee')}
            className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all border border-transparent ${hovered === i ? 'bg-blue-50/50 border-blue-100 shadow-sm' : 'hover:bg-gray-50'}`}>
            <div className={`w-1 h-10 rounded-full ${barColors[i % barColors.length]}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{team.name}</p>
              <p className="text-xs text-gray-400">{team.count} members</p>
            </div>
            <div className="flex -space-x-2">
              {team.avatars?.slice(0, 3).map((a, j) => (
                <div key={j}
                  className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-600">
                  {a}
                </div>
              )) || Array.from({ length: Math.min(3, team.count) }, (_, j) => (
                <div key={j}
                  className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-600">
                  {String.fromCharCode(65 + j)}
                </div>
              ))}
              {team.count > 3 && (
                <div className="w-7 h-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-500">
                  +{team.count - 3}
                </div>
              )}
            </div>
            <svg className={`w-4 h-4 transition ${hovered === i ? 'text-blue-400' : 'text-gray-300'}`}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
        ))}
      </div>
    </div>
  );
}
