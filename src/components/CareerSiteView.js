import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { careerPageStats } from '../data/demoData';

export default function CareerSiteView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Career Site</h2>
          <p className="text-sm text-gray-500">Monitor your career page performance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
            Visit Site
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit Site
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Page Views" value={careerPageStats.totalViews.toLocaleString()} icon="eye" change="+18%" up={true} />
        <StatCard label="Total Applicants" value={careerPageStats.totalApplicants.toLocaleString()} icon="users" change="+12%" up={true} />
        <StatCard label="Conversion Rate" value={careerPageStats.conversionRate.toFixed(1) + '%'} icon="trending" change="+0.8%" up={true} />
        <StatCard label="Active Listings" value={careerPageStats.activeListings} icon="briefcase" change="+3" up={true} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
        {/* Top Job Pages */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Top Job Pages</h3>
          <p className="text-sm text-gray-500 mb-5">Most viewed job listings</p>
          <div className="space-y-4">
            {careerPageStats.topPages.map((page, i) => {
              const pct = ((page.views / careerPageStats.topPages[0].views) * 100);
              return (
                <div key={page.page} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-gray-100 text-gray-500 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                      <span className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition">{page.page}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-gray-400">{page.views.toLocaleString()} views</span>
                      <span className="font-bold text-blue-600">{page.applies} applies</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500" style={{ width: pct + '%' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Traffic Sources</h3>
          <p className="text-sm text-gray-500 mb-5">Where visitors come from</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={careerPageStats.trafficSources} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="source" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,.12)' }} />
              <Bar dataKey="visitors" name="Visitors" radius={[6, 6, 0, 0]}>
                {careerPageStats.trafficSources.map((e, i) => (
                  <rect key={i} fill={e.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="space-y-3 mt-4">
            {careerPageStats.trafficSources.map((src) => (
              <div key={src.source} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: src.color }}></span>
                  <span className="text-sm text-gray-700">{src.source}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{src.visitors.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Site Preview */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-blue-900 rounded-2xl p-8 text-white">
        <div className="max-w-2xl">
          <p className="text-xs text-blue-300 uppercase tracking-widest font-semibold mb-3">Live Preview</p>
          <h3 className="text-2xl font-bold mb-2">COMRISE Career Page</h3>
          <p className="text-gray-400 mb-6">Your career site is live and attracting talent. Keep your job listings updated to maintain strong engagement metrics.</p>
          <div className="flex gap-4">
            <div className="px-5 py-3 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400">Avg Time on Page</p>
              <p className="text-xl font-bold">2m 34s</p>
            </div>
            <div className="px-5 py-3 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400">Bounce Rate</p>
              <p className="text-xl font-bold">32.4%</p>
            </div>
            <div className="px-5 py-3 bg-white/10 rounded-xl">
              <p className="text-xs text-gray-400">Mobile Traffic</p>
              <p className="text-xl font-bold">58%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, up }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {change && <p className={`text-xs font-semibold mt-1 ${up ? 'text-green-600' : 'text-red-500'}`}>{change} vs last month</p>}
    </div>
  );
}
