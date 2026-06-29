'use client'

import { useState, useEffect, useRef } from 'react'
import { Message, ChatSession, ChatConfig } from './types'
import { presetPersonas } from './presets'

const STORAGE_KEY = 'ai-chatbot-sessions'

export function useChat() {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [config, setConfig] = useState<ChatConfig>({
    temperature: 0.7,
    useSearch: false,
    systemInstruction: presetPersonas[0].systemInstruction,
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Load sessions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      setSessions(parsed)
      if (parsed.length > 0) {
        setActiveSessionId(parsed[0].id)
      }
    }
  }, [])

  // Save sessions to localStorage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    }
  }, [sessions])

  const activeSession = sessions.find(s => s.id === activeSessionId)

  const createSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setSessions(prev => [newSession, ...prev])
    setActiveSessionId(newSession.id)
    return newSession.id
  }

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id))
    if (activeSessionId === id) {
      setActiveSessionId(sessions.find(s => s.id !== id)?.id ?? null)
    }
  }

  const renameSession = (id: string, title: string) => {
    setSessions(prev =>
      prev.map(s => (s.id === id ? { ...s, title } : s))
    )
  }

  const sendMessage = async (content: string) => {
    if (!content.trim() || isGenerating) return

    let sessionId = activeSessionId
    if (!sessionId || !sessions.find(s => s.id === sessionId)) {
      sessionId = createSession()
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: Date.now(),
    }

    // Add user message
    setSessions(prev =>
      prev.map(s => {
        if (s.id !== sessionId) return s
        const oldMessages = Array.isArray(s.messages) ? s.messages : []
        return {
          ...s,
          messages: [...oldMessages, userMessage],
          title: oldMessages.length === 0 ? content.slice(0, 30) : s.title,
          updatedAt: Date.now(),
        }
      })
    )

    setIsGenerating(true)

    try {
      const currentSession = sessions.find(s => s.id === sessionId)
      const currentMessages = currentSession && Array.isArray(currentSession.messages)
        ? currentSession.messages
        : []
      const allMessages = [...currentMessages, userMessage]

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: allMessages.map(m => ({
            role: m.role,
            content: m.content || '',
          })),
          systemInstruction: config.systemInstruction,
          temperature: config.temperature,
          useSearch: config.useSearch,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content || '',
        timestamp: Date.now(),
        citations: Array.isArray(data.citations) ? data.citations : [],
      }

      setSessions(prev =>
        prev.map(s => {
          if (s.id !== sessionId) return s
          const oldMessages = Array.isArray(s.messages) ? s.messages : []
          return {
            ...s,
            messages: [...oldMessages, assistantMessage],
            updatedAt: Date.now(),
          }
        })
      )
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: Date.now(),
      }

      setSessions(prev =>
        prev.map(s => {
          if (s.id !== sessionId) return s
          const oldMessages = Array.isArray(s.messages) ? s.messages : []
          return {
            ...s,
            messages: [...oldMessages, errorMessage],
            updatedAt: Date.now(),
          }
        })
      )
    } finally {
      setIsGenerating(false)
    }

  }

  const clearMessages = () => {
    if (activeSessionId) {
      setSessions(prev =>
        prev.map(s =>
          s.id === activeSessionId ? { ...s, messages: [] } : s
        )
      )
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return {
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
  }
}
