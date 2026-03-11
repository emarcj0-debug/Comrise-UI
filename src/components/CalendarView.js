import React, { useState, useMemo } from 'react';
import { calendarEvents, calendarTodos } from '../data/demoData';
import Modal from './Modal';

const eventColors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500', 'bg-red-500'];

export default function CalendarView({ showToast }) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 11));
  const [todoList, setTodoList] = useState(calendarTodos.map(t => ({ ...t })));
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddTodo, setShowAddTodo] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [newEvent, setNewEvent] = useState({ title: '', time: '', type: 'Meeting' });
  const [newTodo, setNewTodo] = useState('');
  const [view, setView] = useState('month');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date(2026, 2, 11));

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const days = [];
    for (let i = firstDay - 1; i >= 0; i--) days.push({ day: daysInPrevMonth - i, current: false });
    for (let i = 1; i <= daysInMonth; i++) days.push({ day: i, current: true });
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) days.push({ day: i, current: false });
    return days;
  }, [year, month]);

  const getEventsForDay = (day) => calendarEvents.filter(e => e.day === day);
  const isToday = (day) => day === 11 && month === 2 && year === 2026;

  const toggleTodo = (idx) => {
    setTodoList(prev => prev.map((t, i) => i === idx ? { ...t, done: !t.done } : t));
    const item = todoList[idx];
    showToast(item.done ? `"${item.text}" marked incomplete` : `"${item.text}" completed! ✓`);
  };

  const deleteTodo = (idx) => {
    const text = todoList[idx].text;
    setTodoList(prev => prev.filter((_, i) => i !== idx));
    showToast(`"${text}" removed`, 'error');
  };

  const addEvent = () => {
    if (!newEvent.title.trim()) return;
    showToast(`Event "${newEvent.title}" added!`);
    setNewEvent({ title: '', time: '', type: 'Meeting' });
    setShowAddEvent(false);
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodoList(prev => [...prev, { text: newTodo, done: false, priority: 'medium' }]);
    showToast('Todo added!');
    setNewTodo('');
    setShowAddTodo(false);
  };

  const completedCount = todoList.filter(t => t.done).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Calendar</h2>
          <p className="text-sm text-gray-500">{calendarEvents.length} events this month</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            {['month', 'week'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${view === v ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
          <button onClick={() => setShowAddEvent(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 shadow-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Event
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-5">
        {/* Calendar Grid */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <button onClick={prevMonth} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500 transition">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <h3 className="text-lg font-semibold text-gray-900 min-w-[180px] text-center">{monthNames[month]} {year}</h3>
              <button onClick={nextMonth} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500 transition">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
            <button onClick={goToday} className="text-xs font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 bg-blue-50 rounded-lg transition">Today</button>
          </div>

          <div className="grid grid-cols-7 gap-0">
            {dayNames.map(d => (
              <div key={d} className="text-center text-xs font-semibold text-gray-400 uppercase py-2">{d}</div>
            ))}
            {calendarDays.map((d, i) => {
              const events = d.current ? getEventsForDay(d.day) : [];
              const today = d.current && isToday(d.day);
              return (
                <div key={i}
                  onClick={() => { if (d.current) { setSelectedDay(d.day); setShowAddEvent(true); } }}
                  className={`min-h-[80px] p-1.5 border border-gray-50 cursor-pointer transition hover:bg-blue-50/30 ${!d.current ? 'opacity-30' : ''} ${today ? 'bg-blue-50/50' : ''}`}>
                  <span className={`text-xs font-medium inline-flex w-6 h-6 items-center justify-center rounded-full ${today ? 'bg-blue-600 text-white' : 'text-gray-600'}`}>
                    {d.day}
                  </span>
                  <div className="mt-1 space-y-0.5">
                    {events.slice(0, 2).map((e, j) => (
                      <div key={j} className={`text-[10px] text-white px-1.5 py-0.5 rounded truncate ${eventColors[j % eventColors.length]}`}>
                        {e.title}
                      </div>
                    ))}
                    {events.length > 2 && (
                      <div className="text-[10px] text-blue-600 font-medium px-1">+{events.length - 2} more</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: Todos & Upcoming */}
        <div className="space-y-5">
          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Upcoming Events</h3>
            <div className="space-y-2">
              {calendarEvents.slice(0, 5).map((e, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition">
                  <div className={`w-1 h-10 rounded-full ${eventColors[i % eventColors.length]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{e.title}</p>
                    <p className="text-xs text-gray-400">{e.time} · Mar {e.day}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Todo List */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Todo List</h3>
                <p className="text-xs text-gray-400">{completedCount}/{todoList.length} completed</p>
              </div>
              <button onClick={() => setShowAddTodo(true)}
                className="w-7 h-7 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-100 transition">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
              <div className="bg-blue-500 h-1.5 rounded-full transition-all" style={{ width: `${todoList.length > 0 ? (completedCount / todoList.length) * 100 : 0}%` }} />
            </div>
            <div className="space-y-1.5 max-h-64 overflow-auto">
              {todoList.map((t, i) => (
                <div key={i} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 group transition">
                  <button onClick={() => toggleTodo(i)}
                    className={`w-4.5 h-4.5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition ${t.done ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-blue-400'}`}>
                    {t.done && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
                  </button>
                  <span className={`text-sm flex-1 ${t.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.text}</span>
                  <button onClick={() => deleteTodo(i)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      <Modal isOpen={showAddEvent} onClose={() => { setShowAddEvent(false); setSelectedDay(null); }} title={`Add Event${selectedDay ? ` — March ${selectedDay}` : ''}`} size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
            <input value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              placeholder="Enter event title..."
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                placeholder="e.g. 10:00 AM"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                <option>Meeting</option><option>Interview</option><option>Review</option><option>Training</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => { setShowAddEvent(false); setSelectedDay(null); }} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={addEvent} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Add Event</button>
          </div>
        </div>
      </Modal>

      {/* Add Todo Modal */}
      <Modal isOpen={showAddTodo} onClose={() => setShowAddTodo(false)} title="Add Todo" size="sm">
        <div className="space-y-4">
          <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Enter todo item..."
            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" autoFocus />
          <div className="flex justify-end gap-2">
            <button onClick={() => setShowAddTodo(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Cancel</button>
            <button onClick={addTodo} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Add</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
