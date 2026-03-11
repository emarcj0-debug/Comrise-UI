import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { sourcingChannels, pipelineStages } from '../data/demoData';

export default function SourcingView() {
  const totalCandidates = sourcingChannels.reduce((sum, ch) => sum + ch.candidates, 0);
  const totalHires = sourcingChannels.reduce((sum, ch) => sum + ch.hires, 0);
  const bestChannel = sourcingChannels.reduce((best, ch) => (ch.hires / ch.candidates) > (best.hires / best.candidates) ? ch : best, sourcingChannels[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Candidates</h2>
          <p className="text-sm text-gray-500">Sourcing analytics and pipeline overview</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Sourced (YTD)" value={totalCandidates.toLocaleString()} change="+22%" up={true} />
        <StatCard label="Total Hires" value={totalHires} change="+12%" up={true} />
        <StatCard label="Conversion Rate" value={((totalHires / totalCandidates) * 100).toFixed(1) + '%'} change="+1.2%" up={true} />
        <StatCard label="Best Channel" value={bestChannel.name} subtitle={((bestChannel.hires / bestChannel.candidates) * 100).toFixed(0) + '% conv.'} />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-1">Sourcing Channel Distribution</h3>
          <p className="text-sm text-gray-500 mb-4">Candidate volume by source</p>
          <div className="flex items-center">
            <ResponsiveContainer width="50%" height={260}>
              <PieChart>
                <Pie data={sourcingChannels} cx="50%" cy="50%" innerRadius={40} outerRadius={100} paddingAngle={2} dataKey="candidates" stroke="none">
                  {sourcingChannels.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/2 space-y-3 pl-4">
              {sourcingChannels.map((ch) => (
                <div key={ch.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: ch.color }}></span>
                    <span className="text-sm text-gray-700">{ch.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{ch.candidates}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-1">Channel Conversion Rates</h3>
          <p className="text-sm text-gray-500 mb-4">Hires per sourcing channel</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={sourcingChannels} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={110} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
              <Bar dataKey="hires" name="Hires" radius={[0, 8, 8, 0]}>
                {sourcingChannels.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Pipeline Funnel</h3>
        <p className="text-sm text-gray-500 mb-5">Current candidate pipeline stages</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {pipelineStages.map((s) => (
            <div key={s.stage} className="text-center p-4 rounded-xl border border-gray-100 hover:shadow-md transition">
              <p className="text-2xl font-bold" style={{ color: s.color }}>{s.count}</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">{s.stage}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, up, subtitle }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {change && <p className={`text-xs font-semibold mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>{change} vs last month</p>}
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}
