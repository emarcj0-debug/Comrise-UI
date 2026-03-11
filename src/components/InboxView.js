import React, { useState, useMemo } from 'react';
import { inboxMessages } from '../data/demoData';
import Modal from './Modal';

export default function InboxView({ showToast }) {
  const [messages, setMessages] = useState(inboxMessages.map(m => ({ ...m })));
  const [selectedId, setSelectedId] = useState(inboxMessages[0]?.id || null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [composeOpen, setComposeOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });

  const filtered = useMemo(() => {
    let data = messages;
    if (filter === 'unread') data = data.filter(m => !m.read);
    if (filter === 'read') data = data.filter(m => m.read);
    if (search) data = data.filter(m => m.sender.toLowerCase().includes(search.toLowerCase()) || m.subject.toLowerCase().includes(search.toLowerCase()));
    return data;
  }, [messages, filter, search]);

  const selected = messages.find(m => m.id === selectedId);

  const markAsRead = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
    setSelectedId(id);
  };

  const toggleRead = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !m.read } : m));
    showToast('Message updated');
  };

  const deleteMessage = (id) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    if (selectedId === id) setSelectedId(filtered.find(m => m.id !== id)?.id || null);
    showToast('Message deleted', 'error');
  };

  const starMessage = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, starred: !m.starred } : m));
  };

  const sendReply = () => {
    if (!replyText.trim()) return;
    showToast(`Reply sent to ${selected?.sender}!`);
    setReplyText('');
  };

  const sendCompose = () => {
    if (!composeData.to.trim() || !composeData.subject.trim()) return;
    showToast(`Message sent to ${composeData.to}!`);
    setComposeData({ to: '', subject: '', body: '' });
    setComposeOpen(false);
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="h-[calc(100vh-7rem)]">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inbox</h2>
          <p className="text-sm text-gray-500">{unreadCount} unread messages</p>
        </div>
        <button onClick={() => setComposeOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Compose
        </button>
      </div>

      <div className="flex gap-5 h-[calc(100%-4rem)]">
        {/* Message List */}
        <div className="w-[380px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="p-3 border-b border-gray-100 space-y-2">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search messages..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
            <div className="flex gap-1">
              {['all', 'unread', 'read'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 text-xs font-medium rounded-lg transition ${filter === f ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            {filtered.length === 0 ? (
              <div className="flex items-center justify-center h-full text-sm text-gray-400">No messages</div>
            ) : (
              filtered.map(m => (
                <div key={m.id} onClick={() => markAsRead(m.id)}
                  className={`flex items-start gap-3 p-3 border-b border-gray-50 cursor-pointer transition-all ${selectedId === m.id ? 'bg-blue-50 border-l-2 border-l-blue-500' : 'hover:bg-gray-50'} ${!m.read ? 'bg-blue-50/30' : ''}`}>
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {m.sender.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm truncate ${!m.read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>{m.sender}</span>
                      <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{m.time}</span>
                    </div>
                    <p className={`text-xs truncate mt-0.5 ${!m.read ? 'text-gray-700 font-medium' : 'text-gray-500'}`}>{m.subject}</p>
                    {m.tags && (
                      <div className="flex gap-1 mt-1.5">
                        {m.tags.map(t => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <button onClick={(e) => { e.stopPropagation(); starMessage(m.id); }}
                      className={`text-sm ${m.starred ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'} transition`}>★</button>
                    {!m.read && <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto" />}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Message Detail */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          {selected ? (
            <>
              <div className="p-5 border-b border-gray-100">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                      {selected.sender.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{selected.subject}</h3>
                      <p className="text-sm text-gray-500">{selected.sender} · {selected.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => toggleRead(selected.id)} title={selected.read ? 'Mark unread' : 'Mark read'}
                      className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    </button>
                    <button onClick={() => deleteMessage(selected.id)}
                      className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500 transition">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-auto p-5">
                <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
                  <p>{selected.preview || `Dear Team,\n\nRegarding "${selected.subject}", I wanted to follow up on our previous discussion. Please review the attached documents and provide your feedback at your earliest convenience.\n\nBest regards,\n${selected.sender}`}</p>
                </div>
                {selected.attachments && selected.attachments.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Attachments</p>
                    <div className="flex gap-2 flex-wrap">
                      {selected.attachments.map((a, i) => (
                        <button key={i} onClick={() => showToast(`Downloading ${a}...`, 'info')}
                          className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-100 hover:bg-blue-50 hover:border-blue-200 transition text-sm text-gray-600 hover:text-blue-600">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-gray-100">
                <div className="flex gap-2">
                  <input value={replyText} onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendReply()}
                    placeholder={`Reply to ${selected.sender}...`}
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
                  <button onClick={sendReply}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition active:scale-95 disabled:opacity-50"
                    disabled={!replyText.trim()}>
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto mb-3 text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <p className="text-sm">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={composeOpen} onClose={() => setComposeOpen(false)} title="New Message" size="lg">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
            <input value={composeData.to} onChange={(e) => setComposeData({ ...composeData, to: e.target.value })}
              placeholder="recipient@email.com"
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input value={composeData.subject} onChange={(e) => setComposeData({ ...composeData, subject: e.target.value })}
              placeholder="Enter subject..."
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea value={composeData.body} onChange={(e) => setComposeData({ ...composeData, body: e.target.value })}
              rows={6} placeholder="Type your message..."
              className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-300 resize-none" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setComposeOpen(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition">Discard</button>
            <button onClick={sendCompose} className="px-5 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95">Send Message</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
