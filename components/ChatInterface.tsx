'use client'

import { useEffect, useRef } from 'react'
import { Chat } from '@/types/chat'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { LoadingIndicator } from './LoadingIndicator'
import { StreamingMessage } from './StreamingMessage'
import { useChat } from '@/hooks/useChat'
import { motion } from 'framer-motion'
import { Sparkles, MessageSquare, Zap, Shield } from 'lucide-react'

interface ChatInterfaceProps {
  initialChat: Chat
  onChatUpdate: (chat: Chat) => void
}

export function ChatInterface({ initialChat, onChatUpdate }: ChatInterfaceProps) {
  const { chat, isLoading, streamingMessage, sendMessage, updateChat } = useChat(initialChat)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    updateChat(initialChat)
  }, [initialChat.id])

  useEffect(() => {
    onChatUpdate(chat)
  }, [chat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat.messages, isLoading, streamingMessage])

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        {chat.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="relative inline-block mb-8"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl blur-3xl opacity-20 animate-pulse" />
                <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-violet-500/30">
                  <motion.div
                    animate={{
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Sparkles className="w-12 h-12 text-white" />
                  </motion.div>
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
              >
                Welcome to Monad AI
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto"
              >
                Experience the next generation of AI chat, powered by the Monad testnet. Fast, secure, and intelligent.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {[
                  {
                    icon: MessageSquare,
                    title: 'Intelligent Chat',
                    desc: 'Natural conversations with context-aware responses'
                  },
                  {
                    icon: Zap,
                    title: 'Lightning Fast',
                    desc: 'Powered by Monad\'s high-performance infrastructure'
                  },
                  {
                    icon: Shield,
                    title: 'Secure & Private',
                    desc: 'Your conversations are protected and private'
                  },
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-violet-500/30 hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                      <feature.icon className="w-6 h-6 text-violet-400 group-hover:text-violet-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto py-10 px-4">
            <div className="space-y-6">
              {chat.messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ChatMessage message={message} />
                </motion.div>
              ))}
              {streamingMessage && (
                <StreamingMessage content={streamingMessage} />
              )}
              {isLoading && !streamingMessage && <LoadingIndicator />}
            </div>
            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}
      </div>

      <div className="p-6 pt-2 pb-6 max-w-4xl mx-auto w-full">
        <ChatInput onSend={sendMessage} disabled={isLoading} />
      </div>
    </div>
  )
}
