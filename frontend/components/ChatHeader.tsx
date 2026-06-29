'use client'

import { ChatSession } from '@/lib/types'
import { PanelLeftClose, PanelLeftOpen, Settings, Trash2, Download, Bot } from 'lucide-react'

interface ChatHeaderProps {
  session: ChatSession | undefined
  isSidebarOpen: boolean
  onToggleSidebar: () => void
  onOpenSettings: () => void
  onClearMessages: () => void
}

export function ChatHeader({
  session,
  isSidebarOpen,
  onToggleSidebar,
  onOpenSettings,
  onClearMessages,
}: ChatHeaderProps) {
  const handleExport = () => {
    if (!session) return

    const data = {
      title: session.title,
      messages: session.messages,
      exportedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${session.title.replace(/\s+/g, '_')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="sticky top-0 w-full h-16 flex-shrink-0 border-b border-white/[0.08] flex items-center justify-between px-6 bg-[#0a0a0f]/90 backdrop-blur-md z-20">
      <div className="flex items-center gap-4">


        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-white/5 rounded-xl transition-all duration-200 text-slate-400 hover:text-white"
          title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
        >
          {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
        </button>

        <div className="flex items-center gap-2">
          {session && (
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          )}
          <h1 className="text-sm font-semibold text-white tracking-tight truncate max-w-sm sm:max-w-md">
            {session?.title || 'New Conversation'}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {session && (
          <>
            <button
              onClick={handleExport}
              disabled={session.messages.length === 0}
              className="p-2 hover:bg-white/5 rounded-xl transition-all duration-200 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:text-slate-600 disabled:cursor-not-allowed"
              title="Export Conversation"
            >
              <Download size={18} />
            </button>
            <button
              onClick={onClearMessages}
              disabled={session.messages.length === 0}
              className="p-2 hover:bg-rose-500/10 rounded-xl transition-all duration-200 text-slate-400 hover:text-rose-400 disabled:opacity-30 disabled:hover:bg-transparent disabled:text-slate-600 disabled:cursor-not-allowed"
              title="Clear Messages"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
        <button
          onClick={onOpenSettings}
          className="p-2 hover:bg-white/5 rounded-xl transition-all duration-200 text-slate-400 hover:text-white"
          title="Assistant Configuration"
        >
          <Settings size={18} />
        </button>
      </div>
    </div>
  )
}

