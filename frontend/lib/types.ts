export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  citations?: Citation[]
}

export interface Citation {
  title: string
  uri: string
}

export interface ChatSession {
  id: string
  title: string
  messages: Message[]
  createdAt: number
  updatedAt: number
  persona?: PresetPersona
}

export interface PresetPersona {
  id: string
  name: string
  description: string
  systemInstruction: string
  icon: string
}

export interface ChatConfig {
  temperature: number
  useSearch: boolean
  systemInstruction: string
}
