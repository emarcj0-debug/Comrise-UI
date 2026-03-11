import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HiringTable from './components/HiringTable';
import JobsSummary from './components/JobsSummary';
import TaskList from './components/TaskList';
import EmployeePanel from './components/EmployeePanel';
import SourcingView from './components/SourcingView';
import ReportsView from './components/ReportsView';
import InboxView from './components/InboxView';
import CalendarView from './components/CalendarView';
import JobsView from './components/JobsView';
import ReferralsView from './components/ReferralsView';
import CareerSiteView from './components/CareerSiteView';
import EmployeeView from './components/EmployeeView';
import StructureView from './components/StructureView';
import SettingsView from './components/SettingsView';
import Toast from './components/Toast';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const onNavigate = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'inbox':
        return <InboxView showToast={showToast} />;
      case 'calendar':
        return <CalendarView />;
      case 'recruitment':
        return <JobsView />;
      case 'sourcing':
        return <SourcingView />;
      case 'referrals':
        return <ReferralsView showToast={showToast} />;
      case 'career':
        return <CareerSiteView />;
      case 'employee':
        return <EmployeeView />;
      case 'structure':
        return <StructureView showToast={showToast} />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
                <p className="text-sm text-gray-500">Today is Wednesday, 11th March 2026</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">Mar 1 — Mar 31</span>
                <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none">
                  <option>Monthly</option>
                  <option>Weekly</option>
                </select>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
                  Filter
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                  Export
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
              <div className="space-y-6">
                <HiringTable showToast={showToast} onNavigate={onNavigate} />
                <TaskList showToast={showToast} />
              </div>
              <div className="space-y-6">
                <JobsSummary onNavigate={onNavigate} />
                <EmployeePanel onNavigate={onNavigate} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="ml-[220px]">
        <Header />
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default App;
