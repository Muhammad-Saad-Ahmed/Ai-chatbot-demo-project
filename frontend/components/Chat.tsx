'use client'

import { useEffect } from 'react'
import { useChat } from '@/lib/useChat'
import { Sidebar } from './Sidebar'
import { ChatHeader } from './ChatHeader'
import { ChatInput } from './ChatInput'
import { MessageItem } from './MessageItem'
import { EmptyState } from './EmptyState'
import { SettingsPanel } from './SettingsPanel'
import { useState } from 'react'

export function Chat() {
  const {
    sessions,
    activeSession,
    activeSessionId,
    setActiveSessionId,
    isGenerating,
    config,
    setConfig,
    messagesEndRef,
    createSession,
    deleteSession,
    renameSession,
    sendMessage,
    clearMessages,
    scrollToBottom,
  } = useChat()

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Handle responsive sidebar defaults based on window width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true)
      } else {
        setIsSidebarOpen(false)
      }
    }
    handleResize() // Set initial
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Lock viewport scroll offset to absolute (0,0) to prevent browser auto-scroll on input focus
  useEffect(() => {
    const lockScroll = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, 0)
      }
      if (document.documentElement.scrollTop !== 0 || document.documentElement.scrollLeft !== 0) {
        document.documentElement.scrollTop = 0
        document.documentElement.scrollLeft = 0
      }
      if (document.body.scrollTop !== 0 || document.body.scrollLeft !== 0) {
        document.body.scrollTop = 0
        document.body.scrollLeft = 0
      }
    }

    window.addEventListener('scroll', lockScroll, { capture: true, passive: true })
    document.addEventListener('scroll', lockScroll, { capture: true, passive: true })

    // Snap back instantly on focus events to override native browser center-on-focus behaviour
    const handleFocusIn = () => {
      setTimeout(lockScroll, 0)
    }
    window.addEventListener('focusin', handleFocusIn, { capture: true, passive: true })

    return () => {
      window.removeEventListener('scroll', lockScroll, { capture: true })
      document.removeEventListener('scroll', lockScroll, { capture: true })
      window.removeEventListener('focusin', handleFocusIn, { capture: true })
    }

  }, [])


  useEffect(() => {
    scrollToBottom()
  }, [activeSession?.messages, scrollToBottom])


  return (
    <div className="flex h-screen w-screen relative overflow-hidden bg-transparent">
      {/* Sidebar with overlay backdrop on small screens */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <div className={`fixed inset-y-0 left-0 z-30 lg:static lg:z-10 transition-transform duration-300 lg:transition-none h-screen ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <Sidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onSelectSession={setActiveSessionId}
          onNewSession={createSession}
          onDeleteSession={deleteSession}
          onRenameSession={renameSession}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen bg-transparent overflow-hidden">
        <ChatHeader
          session={activeSession}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onClearMessages={clearMessages}
        />




        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {activeSession && activeSession.messages.length > 0 ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {activeSession.messages.map((message) => (
                <MessageItem key={message.id} message={message} />
              ))}
              {isGenerating && (
                <div className="flex items-center gap-3 pl-14 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-violet-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nexus thinking</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          ) : (
            <EmptyState onSendMessage={sendMessage} />
          )}
        </div>

        {/* Input */}
        <ChatInput
          onSendMessage={sendMessage}
          isGenerating={isGenerating}
        />
      </div>

      {/* Settings Panel with overlay backdrop on small screens */}
      {isSettingsOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden"
            onClick={() => setIsSettingsOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-30 lg:static lg:z-10 h-screen">
            <SettingsPanel
              config={config}
              onConfigChange={setConfig}
              onClose={() => setIsSettingsOpen(false)}
              session={activeSession}
            />
          </div>

        </>
      )}
    </div>
  )
}


