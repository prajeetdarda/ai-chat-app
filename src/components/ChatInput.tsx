import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!disabled) {
      textareaRef.current?.focus()
    }
  }, [disabled])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const prompt = input.trim()
    if (!prompt || disabled) return
    onSend(prompt)
    setInput('')
    setTimeout(() => textareaRef.current?.focus(), 0)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="border-t border-gray-100 px-6 py-4">
      <form onSubmit={handleSubmit} className="flex gap-3 items-end">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything, start typing....."
          rows={1}
          className="flex-1 bg-gray-50 rounded-xl px-4 py-2.5 text-sm outline-none placeholder-gray-400 border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none field-sizing-content max-h-32"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  )
}
