'use client'

import { ChatConfig, ChatSession, Message } from '@/lib/types'
import { presetPersonas } from '@/lib/presets'
import { X, Thermometer, Globe, Cpu, BarChart2 } from 'lucide-react'

interface SettingsPanelProps {
  config: ChatConfig
  onConfigChange: (config: ChatConfig) => void
  onClose: () => void
  session: ChatSession | undefined
}

export function SettingsPanel({ config, onConfigChange, onClose, session }: SettingsPanelProps) {
  // Estimate tokens: roughly 4 characters per English token on average
  const countTokens = (messages: Message[]) => {
    let totalChars = 0
    messages.forEach(msg => {
      totalChars += (msg.content || '').length
    })
    return Math.ceil(totalChars / 4)
  }

  const tokenCount = session && Array.isArray(session.messages) ? countTokens(session.messages) : 0

  return (
    <div className="w-80 border-l border-white/5 glass-panel flex flex-col h-full z-20">
      {/* Title Header */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/20">
        <div className="flex items-center gap-2">
          <Cpu size={16} className="text-violet-400" />
          <h2 className="text-sm font-bold text-white tracking-wide uppercase">AI Configurations</h2>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-slate-400 hover:text-white"
          title="Close Settings"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Token Usage Stats Card */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-3 shadow-inner">
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <BarChart2 size={14} className="text-violet-400" />
            <h4 className="text-[10px] font-bold uppercase tracking-widest">Conversation Stats</h4>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Total Messages:</span>
            <span className="font-semibold text-white">{session?.messages?.length || 0}</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Est. Token Count:</span>
            <span className="font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-md text-[11px]">
              {tokenCount} tokens
            </span>
          </div>
        </div>

        {/* Persona Selection */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Model Persona</h3>
          <div className="space-y-2">
            {presetPersonas.map((persona) => {
              const isSelected = config.systemInstruction === persona.systemInstruction
              return (
                <button
                  key={persona.id}
                  onClick={() =>
                    onConfigChange({ ...config, systemInstruction: persona.systemInstruction })
                  }
                  className={`w-full flex items-start gap-3.5 p-3.5 rounded-xl text-left border transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border-violet-500/40 text-white shadow-inner shadow-violet-500/5'
                      : 'bg-white/[0.02] border-transparent hover:border-white/5 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="text-2xl mt-0.5 filter drop-shadow-md">{persona.icon}</span>
                  <div>
                    <p className={`font-semibold text-xs ${isSelected ? 'text-violet-300' : 'text-white'}`}>
                      {persona.name}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                      {persona.description}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Temperature Range Slider */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Thermometer size={14} className="text-violet-400" />
              Temperature (Creativity)
            </label>
            <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md">
              {config.temperature}
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={config.temperature}
              onChange={(e) =>
                onConfigChange({ ...config, temperature: parseFloat(e.target.value) })
              }
              className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-violet-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
            <span>Precise (0.0)</span>
            <span>Creative (2.0)</span>
          </div>
        </div>

        {/* Web Search Switch Toggle */}
        <div className="pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Globe size={14} className="text-violet-400" />
              Google Search
            </label>
            <button
              onClick={() => onConfigChange({ ...config, useSearch: !config.useSearch })}
              className={`w-10 h-5.5 rounded-full transition-all duration-300 relative ${
                config.useSearch ? 'bg-violet-600 shadow-md shadow-violet-600/20' : 'bg-white/10'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-0.75 transition-all duration-300 ${
                  config.useSearch ? 'left-5.25' : 'left-0.75'
                }`}
              />
            </button>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 leading-normal">
            Enable live search grounding to fetch modern context and information.
          </p>
        </div>

        {/* Custom Instructions */}
        <div className="space-y-2 pt-2">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
            System Directive
          </label>
          <textarea
            value={config.systemInstruction}
            onChange={(e) =>
              onConfigChange({ ...config, systemInstruction: e.target.value })
            }
            rows={4}
            className="w-full bg-black/45 border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 resize-none leading-relaxed"
            placeholder="Instruct the model how it should behave..."
          />
        </div>
      </div>
    </div>
  )
}
