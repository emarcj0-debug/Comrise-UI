import React, { useState } from 'react';
import { tasksData } from '../data/demoData';
import Modal from './Modal';

const bgColors = ['bg-blue-50', 'bg-green-50', 'bg-orange-50', 'bg-purple-50', 'bg-pink-50'];
const borderColors = ['border-l-blue-500', 'border-l-green-500', 'border-l-orange-500', 'border-l-purple-500', 'border-l-pink-500'];

export default function TaskList({ showToast }) {
  const [tasks, setTasks] = useState(tasksData);
  const [filter, setFilter] = useState('Today');
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', time: '', date: '' });

  const toggleComplete = (idx) => {
    setTasks(prev => prev.map((t, i) => i === idx ? { ...t, completed: !t.completed } : t));
    const task = tasks[idx];
    showToast(task.completed ? `"${task.title}" marked incomplete` : `"${task.title}" completed! ✓`);
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks(prev => [...prev, {
      title: newTask.title,
      time: newTask.time || '9:00 AM - 10:00 AM',
      date: newTask.date || 'Today',
      completed: false
    }]);
    showToast('Task added successfully!');
    setNewTask({ title: '', time: '', date: '' });
    setShowAdd(false);
  };

  const deleteTask = (idx) => {
    const title = tasks[idx].title;
    setTasks(prev => prev.filter((_, i) => i !== idx));
    showToast(`"${title}" deleted`, 'error');
  };

  const filteredTasks = filter === 'Today'
    ? tasks.filter(t => t.date === 'Today' || !t.date)
    : tasks;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Upcoming Tasks</h3>
        <div className="flex items-center gap-2">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
            <option>Today</option>
            <option>This Week</option>
          </select>
          <button onClick={() => setShowAdd(true)}
            className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition active:scale-95">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            ADD TASK
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8 text-sm text-gray-400">No tasks for this period</div>
        ) : (
          filteredTasks.map((task, i) => (
            <div key={i}
              className={`flex items-center gap-3 p-3 rounded-xl border-l-[3px] ${borderColors[i % borderColors.length]} ${bgColors[i % bgColors.length]} group transition-all ${task.completed ? 'opacity-60' : ''}`}>
              <button onClick={() => toggleComplete(i)}
                className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-blue-400 group-hover:border-blue-400'}`}>
                {task.completed && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>{task.title}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span className="text-xs text-gray-400">{task.time}</span>
                </div>
              </div>
              <button onClick={() => deleteTask(i)}
                className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg hover:bg-red-100 flex items-center justify-center text-gray-400 hover:text-red-500 transition">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
              </button>
            </div>
          ))
        )}
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Task" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
            <input value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              placeholder="Enter task title..."
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input value={newTask.time} onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
              placeholder="e.g. 9:00 AM - 10:00 AM"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={addTask} className="px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Add Task</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
