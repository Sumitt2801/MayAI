/**
 * ChatListItems.jsx
 * Renders filtered and sorted list of chats
 */
import React from 'react'
import { sanitizeChatTitle } from '../utils/messageFormatting'

export const ChatListItems = ({ chats, currentChatId, filteredList, onSelectChat, onDeleteChat, isDraftConversation }) => {
  if (filteredList.length === 0) {
    return (
      <div className='mt-4 flex items-center justify-center py-8'>
        <p className='text-xs text-white/40'>No chats yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className='mt-3 space-y-1'>
      {filteredList.map((chatId) => {
        const chat = chats[chatId]
        if (!chat) return null

        const isSelected = !isDraftConversation && currentChatId === chatId
        const chatTitle = sanitizeChatTitle(chat.title)

        return (
          <div
            key={chatId}
            className={`group flex items-center rounded-md border transition ${
              isSelected
                ? 'border border-white/30 bg-white/8 text-white shadow-md'
                : 'border border-transparent bg-transparent text-white/70 hover:border-white/20 hover:bg-white/5 hover:text-white'
            }`}
          >
            <button
              type='button'
              onClick={() => onSelectChat(chatId)}
              className='min-w-0 flex-1 px-2.5 py-2 text-left'
              title={chatTitle}
            >
              <p className='truncate text-sm font-medium'>
                {chatTitle}
              </p>
            </button>
            <button
              type='button'
              onClick={() => onDeleteChat(chatId)}
              className='mr-1 rounded px-2 py-1 text-xs text-white/35 opacity-0 transition hover:bg-red-400/10 hover:text-red-300 group-hover:opacity-100 focus:opacity-100'
              aria-label={`Delete ${chatTitle}`}
              title='Delete chat'
            >
              x
            </button>
          </div>
        )
      })}
    </div>
  )
}
