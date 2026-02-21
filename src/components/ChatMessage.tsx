import ReactMarkdown from 'react-markdown'
import type { Message } from '../types/chat'

export function ChatMessage({ role, content }: Message) {
  const isUser = role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-white border border-gray-200 text-gray-800 prose prose-sm max-w-none'
        }`}
      >
        {isUser ? <span className="whitespace-pre-wrap">{content}</span> : <ReactMarkdown>{content}</ReactMarkdown>}
      </div>
    </div>
  )
}
