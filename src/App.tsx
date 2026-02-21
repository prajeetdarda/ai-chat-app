import { useRef, useEffect } from 'react'
import { useChat } from './hooks/useChat'
import { ChatMessage } from './components/ChatMessage'
import { ChatInput } from './components/ChatInput'

export default function App() {
  const { messages, loading, error, sendMessage, clearChat } = useChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className="h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6 flex items-center justify-center">
      <div className="flex flex-col w-full max-w-3xl h-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <header className="relative flex items-center justify-center px-6 py-4 border-b border-gray-100">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">AI Chat</h1>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="absolute right-6 text-sm text-red-600 border border-red-600 bg-red-50 rounded-lg px-3 py-1.5 hover:text-white hover:bg-red-600 transition-colors cursor-pointer"            
            >
              Clear chat
            </button>
          )}
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          {messages.length === 0 && !loading && (
            <p className="text-center text-gray-400 mt-24 text-sm">
              Send a message to start chatting.
            </p>
          )}

          {messages.map((msg, i) => (
            <ChatMessage key={i} {...msg} />
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-sm text-gray-400 animate-pulse">
                Thinking…
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center">
              <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl px-4 py-2 text-sm break-words overflow-hidden max-w-full">
                {error}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </main>

        <ChatInput onSend={sendMessage} disabled={loading} />
      </div>
    </div>
  )
}
