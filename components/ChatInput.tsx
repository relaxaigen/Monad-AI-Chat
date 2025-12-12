'use client'

import { useState, KeyboardEvent, useRef, useEffect } from 'react'
import { Send, Sparkles, Command } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px'
    }
  }, [input])

  return (
    <div className="relative w-full">
      <motion.div
        animate={{
          boxShadow: isFocused ? '0 0 20px -5px rgba(139, 92, 246, 0.3)' : '0 0 0px 0px rgba(0,0,0,0)',
        }}
        className={`relative rounded-3xl border transition-all duration-300 ${
          isFocused ? 'bg-white/[0.05] border-violet-500/50' : 'bg-white/[0.02] border-white/10'
        }`}
      >
        <div className="flex items-end gap-2 p-3">
          <div className="flex-1 relative min-w-0">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Ask anything..."
              disabled={disabled}
              rows={1}
              className="w-full bg-transparent text-white text-[15px] leading-relaxed px-4 py-3 resize-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed placeholder-gray-500/80"
              style={{
                minHeight: '48px',
                maxHeight: '200px',
              }}
            />
            <AnimatePresence>
              {!input && !isFocused && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none"
                >
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] text-gray-500 font-medium">
                    <Command className="w-3 h-3" />
                    <span>K</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            className={`p-3 rounded-2xl flex-shrink-0 transition-all duration-200 ${
              input.trim()
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25'
                : 'bg-white/5 text-gray-500 hover:bg-white/10'
            }`}
          >
            {input.trim() ? (
              <Send className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5 opacity-50" />
            )}
          </motion.button>
        </div>
      </motion.div>

      <div className="flex justify-center mt-3">
        <p className="text-[11px] text-gray-500 flex items-center gap-2">
          <span>Monad AI can make mistakes. Check important info.</span>
        </p>
      </div>
    </div>
  )
}
