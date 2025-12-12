'use client'

import { Chat } from '@/types/chat'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquarePlus, Trash2, MessageSquare } from 'lucide-react'

interface SidebarProps {
  chats: Chat[]
  currentChatId: string | null
  onSelectChat: (chatId: string) => void
  onNewChat: () => void
  onDeleteChat: (chatId: string) => void
  isOpen: boolean
}

export function Sidebar({
  chats,
  currentChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  isOpen,
}: SidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: -320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -320, opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="w-80 bg-[#0a0a0f]/95 backdrop-blur-xl border-r border-white/5 flex flex-col h-full relative z-20 shadow-2xl"
        >
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />

          <div className="relative p-5">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNewChat}
              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl px-4 py-3.5 flex items-center justify-center gap-2.5 transition-all duration-300 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 font-medium group"
            >
              <MessageSquarePlus className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>New Chat</span>
            </motion.button>
          </div>

          <div className="relative flex-1 overflow-y-auto px-3 py-2 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {chats.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 px-6 text-center">
                <div className="w-16 h-16 mb-4 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                  <MessageSquare className="w-7 h-7 text-gray-600" />
                </div>
                <h3 className="text-sm font-medium text-gray-300 mb-1">No chats yet</h3>
                <p className="text-xs text-gray-500">
                  Start a new conversation to explore the power of Monad AI
                </p>
              </div>
            ) : (
              chats.map((chat, index) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={`group relative rounded-xl p-3 cursor-pointer transition-all duration-200 border ${
                    currentChatId === chat.id
                      ? 'bg-white/[0.08] border-violet-500/30'
                      : 'bg-transparent border-transparent hover:bg-white/[0.03] hover:border-white/5'
                  }`}
                  onClick={() => onSelectChat(chat.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      currentChatId === chat.id
                        ? 'bg-violet-500/20 text-violet-300'
                        : 'bg-white/5 text-gray-500 group-hover:bg-white/10 group-hover:text-gray-400'
                    }`}>
                      <MessageSquare className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className={`text-[13px] font-medium truncate mb-0.5 transition-colors ${
                        currentChatId === chat.id ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                      }`}>
                        {chat.title}
                      </h3>
                      <p className="text-[11px] text-gray-600 truncate">
                        {chat.messages.length} message{chat.messages.length !== 1 && 's'} • {new Date(chat.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteChat(chat.id)
                      }}
                      className={`opacity-0 group-hover:opacity-100 p-1.5 rounded-lg transition-all duration-200 ${
                        currentChatId === chat.id
                          ? 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                          : 'text-gray-500 hover:text-red-400 hover:bg-red-500/10'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {currentChatId === chat.id && (
                    <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-violet-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                  )}
                </motion.div>
              ))
            )}
          </div>

          {/* User info area / bottom actions could go here */}
          <div className="p-4 border-t border-white/5 bg-black/20">
             <div className="flex items-center gap-3 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Monad Testnet Online</span>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
