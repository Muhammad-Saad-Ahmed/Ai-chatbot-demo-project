'use client'

import { Message } from '@/lib/types'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { User, Bot, ExternalLink } from 'lucide-react'

interface MessageItemProps {
  message: Message
}

export function MessageItem({ message }: MessageItemProps) {
  if (!message) return null
  const isUser = message.role === 'user'
  const content = message.content || ''
  const citations = Array.isArray(message.citations) ? message.citations : []

  return (
    <div className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      {/* Bot Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/10 mt-1">
          <Bot size={16} className="text-white animate-float" />
        </div>
      )}

      {/* Message Bubble Container */}
      <div
        className={`max-w-[80%] sm:max-w-[72%] rounded-2xl px-5 py-3.5 shadow-xl shadow-black/5 ${
          isUser
            ? 'bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-tr-none border border-violet-500/10'
            : 'bg-white/[0.03] backdrop-blur-md text-slate-100 border border-white/5 rounded-tl-none'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-relaxed font-medium tracking-wide">
            {content}
          </p>
        ) : (
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>
        )}

        {/* Citations / Sources */}
        {citations.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-white/5">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2.5">
              Verified Sources:
            </p>
            <div className="flex flex-wrap gap-2">
              {citations.map((citation, idx) => {
                if (!citation || !citation.uri) return null
                return (
                  <a
                    key={idx}
                    href={citation.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-indigo-300 hover:text-indigo-200 hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-200"
                  >
                    <span className="truncate max-w-[150px] font-medium">{citation.title || 'Source'}</span>
                    <ExternalLink size={10} className="opacity-70 flex-shrink-0" />
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-slate-300 mt-1">
          <User size={16} />
        </div>
      )}
    </div>
  )
}

