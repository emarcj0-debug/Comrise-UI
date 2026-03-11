import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { monthlyRevenueData, monthlyRecruitmentData, clientSatisfaction, topRecruiters } from '../data/demoData';

export default function ReportsView() {
  const totalRevenue = monthlyRevenueData.reduce((s, d) => s + d.revenue, 0);
  const totalTarget = monthlyRevenueData.reduce((s, d) => s + d.target, 0);
  const avgSat = (clientSatisfaction.reduce((s, d) => s + d.score, 0) / clientSatisfaction.length).toFixed(1);
  const totalPlacements = monthlyRecruitmentData.reduce((s, d) => s + d.placements, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports</h2>
          <p className="text-sm text-gray-500">Revenue, placements and satisfaction analytics</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Annual Revenue" value={'$' + (totalRevenue / 1e6).toFixed(2) + 'M'} change="+14%" up={true} />
        <StatCard label="Target Achievement" value={((totalRevenue / totalTarget) * 100).toFixed(0) + '%'} change="+3%" up={true} />
        <StatCard label="Avg Client Satisfaction" value={avgSat + '/5.0'} change="+0.3" up={true} />
        <StatCard label="Total Placements" value={totalPlacements} change="+8%" up={true} />
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Revenue vs Target</h3>
        <p className="text-sm text-gray-500 mb-4">Monthly revenue performance</p>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyRevenueData}>
            <defs>
              <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => '$' + v / 1000 + 'K'} />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#rg)" dot={{ fill: '#6366f1', r: 3 }} />
            <Line type="monotone" dataKey="target" name="Target" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="6 4" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-1">Submittals & Interviews</h3>
          <p className="text-sm text-gray-500 mb-4">Monthly activity volume</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyRecruitmentData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
              <Bar dataKey="submittals" name="Submittals" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="interviews" name="Interviews" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-1">Client Satisfaction Trend</h3>
          <p className="text-sm text-gray-500 mb-4">Average monthly rating</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={clientSatisfaction}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[3.5, 5]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
              <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4, stroke: '#fff', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-5">Top Recruiters</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs uppercase">
                <th className="text-left py-3 px-4 font-semibold">Rank</th>
                <th className="text-left py-3 px-4 font-semibold">Recruiter</th>
                <th className="text-center py-3 px-4 font-semibold">Placements</th>
                <th className="text-right py-3 px-4 font-semibold">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topRecruiters.map((r, i) => {
                const rankClass = i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-gray-200 text-gray-600' : 'bg-gray-100 text-gray-500';
                const avatarClass = i === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600' : i === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' : 'bg-gradient-to-br from-blue-400 to-blue-600';
                return (
                  <tr key={r.name} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold ${rankClass}`}>#{i + 1}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold ${avatarClass}`}>{r.avatar}</div>
                        <span className="font-medium text-gray-800">{r.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold">{r.placements}</td>
                    <td className="py-3.5 px-4 text-right font-bold text-green-600">{'$' + r.revenue.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 rounded-2xl p-6 text-white">
          <h3 className="text-lg font-bold mb-5">Annual Summary</h3>
          <div className="space-y-4">
            <div className="p-4 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400 mb-1">Total Placements</p>
              <p className="text-2xl font-bold">{totalPlacements}</p>
            </div>
            <div className="p-4 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold">{'$' + (totalRevenue / 1e6).toFixed(2) + 'M'}</p>
            </div>
            <div className="p-4 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400 mb-1">Avg Satisfaction</p>
              <p className="text-2xl font-bold">{avgSat + '/5.0'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, up }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {change && <p className={`text-xs font-semibold mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>{change} vs last month</p>}
    </div>
  );
}
