/**
 * ChatHeader.jsx
 * Displays current chat title and sidebar toggle button
 */
import React from 'react'
import { sanitizeChatTitle } from '../utils/messageFormatting'

export const ChatHeader = ({ activeChat, isDesktopSidebarVisible, onToggleSidebar, onExport }) => {
  return (
    <header className='border-b border-white/10 px-5 py-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div>
          <p className='text-xs uppercase tracking-[0.12em] text-white/45'>
            MayAI Conversation
          </p>
          <h1 className='mt-1 font-display text-xl font-semibold text-white'>
            Ask MayAI Anything
          </h1>
        </div>

        <div className='hidden items-center gap-2 md:flex'>
          {activeChat ? (
            <button
              type='button'
              onClick={onExport}
              className='rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/75 transition hover:bg-white/10 hover:text-white'
            >
              Export
            </button>
          ) : null}
          <button
            type='button'
            onClick={onToggleSidebar}
            className='rounded-md border border-white/20 bg-[#1d1d1d] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#262626]'
            aria-label='Toggle sidebar'
          >
            {isDesktopSidebarVisible ? 'Hide Sidebar' : 'Show Sidebar'}
          </button>
        </div>
      </div>

      <h2 className='mt-2 font-display text-base font-medium text-white/85'>
        {activeChat ? sanitizeChatTitle(activeChat.title) : 'Start a new conversation'}
      </h2>
    </header>
  )
}
