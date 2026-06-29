import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Chatbot - Premium Gemini Assistant',
  description: 'A beautiful and responsive AI-powered chatbot with Gemini integration',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="h-screen w-screen bg-[#030303] text-gray-100 antialiased overflow-hidden relative">
        {/* Ambient Glows */}
        <div className="absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/8 blur-[130px] pointer-events-none z-0" />
        <div className="absolute top-[40%] left-[35%] w-[30vw] h-[30vw] rounded-full bg-fuchsia-500/5 blur-[120px] pointer-events-none z-0" />

        <div className="relative z-10 h-full w-full flex overflow-hidden">
          {children}
        </div>
      </body>

    </html>
  )
}

