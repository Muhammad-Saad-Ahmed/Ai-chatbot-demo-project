'use client'

import { Sparkles, Code, Lightbulb, BookOpen, ArrowRight } from 'lucide-react'

interface EmptyStateProps {
  onSendMessage: (message: string) => void
}

const suggestions = [
  {
    icon: <Sparkles size={18} />,
    title: 'Explain quantum computing',
    subtitle: 'in simple terms',
    message: 'Explain quantum computing in simple terms that a beginner can understand.',
  },
  {
    icon: <Code size={18} />,
    title: 'Write a Python function',
    subtitle: 'to sort a list of dicts',
    message: 'Write a Python function to sort a list of dictionaries by a specific key.',
  },
  {
    icon: <Lightbulb size={18} />,
    title: 'Brainstorm mobile app ideas',
    subtitle: 'for language learning',
    message: 'Give me 5 creative ideas for a mobile app that helps people learn languages.',
  },
  {
    icon: <BookOpen size={18} />,
    title: 'Compare React and Vue',
    subtitle: 'which should I choose?',
    message: 'What are the key differences between React and Vue? Which should I choose for a new project?',
  },
]

export function EmptyState({ onSendMessage }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 max-w-4xl mx-auto z-10">
      {/* Animated Glowing Centerpiece */}
      <div className="text-center mb-12 relative">
        <div className="relative w-20 h-20 mx-auto mb-6">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-violet-600 to-indigo-600 blur-xl opacity-50 animate-pulse-glow" />
          {/* Real logo card */}
          <div className="relative w-20 h-20 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl border border-white/10 animate-float">
            <Sparkles size={36} className="text-white" />
          </div>
        </div>

        <h2 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-200 to-cyan-300 mb-3 sm:text-5xl">
          How can I help you today?
        </h2>
        <p className="text-slate-400 text-sm sm:text-base font-medium max-w-lg mx-auto">
          Start a new conversation or select one of the tailored templates below to test the assistant.
        </p>
      </div>

      {/* Suggestion Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            onClick={() => onSendMessage(suggestion.message)}
            className="glass-card flex items-start gap-4 p-5 rounded-2xl text-left group cursor-pointer"
          >
            <div className="flex-shrink-0 w-11 h-11 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-500 transition-all duration-300">
              {suggestion.icon}
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <p className="text-white font-semibold text-sm group-hover:text-violet-300 transition-colors">
                {suggestion.title}
              </p>
              <p className="text-slate-400 text-xs mt-0.5 truncate">
                {suggestion.subtitle}
              </p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 self-center text-violet-400">
              <ArrowRight size={16} />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
