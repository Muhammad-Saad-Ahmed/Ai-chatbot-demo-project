# AI Chatbot - Next.js + FastAPI

A modern AI chatbot application powered by Google Gemini, built with **Next.js** (frontend) and **FastAPI** (backend).

## Features

- 🤖 **Multiple AI Personas** - General Assistant, Senior Developer, Creative Copywriter, Socratic Teacher
- 💬 **Multi-Session Chat** - Create, rename, and manage multiple conversations
- 🔍 **Web Search Integration** - Optional Google Search grounding for up-to-date information
- 🎨 **Markdown Support** - Full GitHub Flavored Markdown with syntax highlighting
- ⚙️ **Customizable Settings** - Temperature control, custom system instructions
- 💾 **Local Persistence** - All chats saved in browser localStorage
- 📥 **Export Conversations** - Download chats as JSON
- 🎯 **Responsive Design** - Works seamlessly on desktop and mobile

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **React Markdown** - Markdown rendering
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **Google Gemini 2.0 Flash** - Latest AI model
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **Google Gemini API Key** ([Get one here](https://aistudio.google.com/apikey))

## Setup Instructions

### 1. Clone the Repository

```bash
cd ai-chatbot
```

### 2. Environment Setup

```bash
# Create .env file at project root
cp .env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 4. Frontend Setup (Next.js)

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Start Backend (Terminal 1)

```bash
cd backend

# Activate virtual environment if not already active
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

# Run FastAPI server
python -m uvicorn app.main:app --reload --port 8000
```

Backend will be available at: `http://localhost:8000`

### Start Frontend (Terminal 2)

```bash
cd frontend

# Run Next.js development server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## API Endpoints

### Backend API

- `GET /` - Root endpoint
- `GET /api/health` - Health check
- `POST /api/chat` - Send chat message

**Example Chat Request:**

```json
{
  "messages": [
    { "role": "user", "content": "What is FastAPI?" }
  ],
  "systemInstruction": "You are a helpful assistant.",
  "temperature": 0.7,
  "useSearch": false
}
```

**Response:**

```json
{
  "role": "assistant",
  "content": "FastAPI is a modern, fast web framework...",
  "citations": []
}
```

## Project Structure

```
ai-chatbot/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI app entry
│   │   ├── routes.py         # API routes
│   │   ├── gemini.py         # Gemini client
│   │   └── models.py         # Pydantic models
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── app/
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   └── globals.css       # Global styles
│   ├── components/           # React components
│   │   ├── Chat.tsx          # Main chat container
│   │   ├── Sidebar.tsx       # Session management
│   │   ├── ChatHeader.tsx    # Top toolbar
│   │   ├── ChatInput.tsx     # Message input
│   │   ├── MessageItem.tsx   # Message display
│   │   ├── EmptyState.tsx    # Welcome screen
│   │   └── SettingsPanel.tsx # Settings sidebar
│   ├── lib/                  # Utilities
│   │   ├── useChat.ts        # Main chat hook
│   │   ├── types.ts          # TypeScript types
│   │   └── presets.ts        # AI personas
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Configuration

### Environment Variables

Create `.env` at project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Frontend Configuration

The frontend proxies API requests to the backend via `next.config.ts`:

```typescript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://localhost:8000/api/:path*',
    },
  ]
}
```

## Building for Production

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

## Customization

### Adding New AI Personas

Edit `frontend/lib/presets.ts`:

```typescript
{
  id: 'custom',
  name: 'Custom Persona',
  description: 'Your description',
  systemInstruction: 'Your system instruction',
  icon: '🎭',
}
```

### Changing AI Model

Edit `backend/app/gemini.py` and update the model name:

```python
model="gemini-2.0-flash"  # or gemini-1.5-pro, etc.
```

## Troubleshooting

### Backend Issues

- **Import Error**: Make sure virtual environment is activated
- **API Key Error**: Check `.env` file has correct `GEMINI_API_KEY`
- **Port Conflict**: Change port in uvicorn command: `--port 8001`

### Frontend Issues

- **API Connection Failed**: Ensure backend is running on port 8000
- **Module Not Found**: Run `npm install` again
- **Port Conflict**: Next.js will automatically use next available port

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
