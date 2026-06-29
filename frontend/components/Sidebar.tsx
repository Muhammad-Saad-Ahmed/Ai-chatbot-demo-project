'use client'

import { useState } from 'react'
import { ChatSession } from '@/lib/types'
import { MessageSquare, Plus, Trash2, Edit3, Check, X, Sparkles } from 'lucide-react'

interface SidebarProps {
  sessions: ChatSession[]
  activeSessionId: string | null
  isSidebarOpen: boolean
  onToggleSidebar: () => void
  onSelectSession: (id: string) => void
  onNewSession: () => void
  onDeleteSession: (id: string) => void
  onRenameSession: (id: string, title: string) => void
}

export function Sidebar({
  sessions,
  activeSessionId,
  isSidebarOpen,
  onToggleSidebar,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
}: SidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  const handleStartEdit = (session: ChatSession) => {
    setEditingId(session.id)
    setEditTitle(session.title)
  }

  const handleSaveEdit = () => {
    if (editingId && editTitle.trim()) {
      onRenameSession(editingId, editTitle.trim())
    }
    setEditingId(null)
  }

  return (
    <div
      className={`${
        isSidebarOpen ? 'w-72 border-r' : 'w-0 border-r-0'
      } transition-all duration-300 ease-out overflow-hidden glass-panel border-white/5 flex flex-col h-full`}
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
            <Sparkles size={16} className="text-white animate-float" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white tracking-wide leading-tight">Gemini Nexus</h2>
            <span className="text-[10px] text-violet-400 font-semibold tracking-wider uppercase">Internship Demo</span>
          </div>
        </div>
      </div>



      {/* Action Button */}
      <div className="p-4">
        <button
          onClick={onNewSession}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all duration-200 hover:-translate-y-0.5"
        >
          <Plus size={16} />
          <span>New Chat</span>
        </button>
      </div>

      {/* Navigation Session List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
        {sessions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-xs text-slate-500">No recent conversations</p>
          </div>
        ) : (
          sessions.map((session) => (
            <div
              key={session.id}
              className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                activeSessionId === session.id
                  ? 'bg-gradient-to-r from-violet-600/15 to-indigo-600/5 border-l-2 border-violet-500 text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
              }`}
              onClick={() => onSelectSession(session.id)}
            >
              <MessageSquare size={16} className={`flex-shrink-0 ${activeSessionId === session.id ? 'text-violet-400' : 'text-slate-500'}`} />

              {editingId === session.id ? (
                <div className="flex-1 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                    className="flex-1 bg-black/40 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveEdit}
                    className="p-1 hover:bg-white/5 rounded-md text-emerald-400 transition-colors"
                  >
                    <Check size={14} />
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="p-1 hover:bg-white/5 rounded-md text-rose-400 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <span className="flex-1 truncate text-xs font-medium tracking-tight">
                    {session.title}
                  </span>
                  <div className="hidden group-hover:flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleStartEdit(session)
                      }}
                      className="p-1.5 hover:bg-white/10 rounded-md text-slate-400 hover:text-white transition-colors"
                      title="Rename Chat"
                    >
                      <Edit3 size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteSession(session.id)
                      }}
                      className="p-1.5 hover:bg-rose-500/10 rounded-md text-slate-400 hover:text-rose-400 transition-colors"
                      title="Delete Chat"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
