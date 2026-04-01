'use client'

import { useState, useEffect, useRef } from 'react'

interface CreateRuleModalProps {
  isOpen: boolean
  onClose: () => void
  onProceed: (prompt: string) => void
}

export default function CreateRuleModal({ isOpen, onClose, onProceed }: CreateRuleModalProps) {
  const [prompt, setPrompt] = useState('')
  const [visible, setVisible] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isOpen) {
      setVisible(true)
      setTimeout(() => textareaRef.current?.focus(), 100)
    } else {
      setTimeout(() => setVisible(false), 250)
    }
  }, [isOpen])

  const handleProceed = () => {
    if (!prompt.trim()) return
    onProceed(prompt.trim())
    setPrompt('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleProceed()
    }
    if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: 'rgba(15,15,26,0.7)',
        backdropFilter: 'blur(6px)',
        opacity: isOpen ? 1 : 0,
        transition: 'opacity 0.25s ease',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        style={{
          transform: isOpen ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(8px)',
          transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <div
          className="px-6 pt-6 pb-4"
          style={{
            background: 'linear-gradient(135deg, #faf5ff 0%, #f5f3ff 100%)',
            borderBottom: '1px solid #ede9fe',
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h2 className="text-gray-900 font-bold text-base">Create New Rule</h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 py-5">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Create an HR onboarding rule that checks employee type, assigns departments, and sends welcome emails to new hires..."
            rows={5}
            className="w-full rounded-xl border border-gray-200 text-gray-800 text-sm leading-relaxed resize-none outline-none transition-all"
            style={{
              padding: '14px 16px',
              fontFamily: 'inherit',
              background: '#fafafa',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#5534A5'
              e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'
              e.target.style.background = '#ffffff'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb'
              e.target.style.boxShadow = 'none'
              e.target.style.background = '#fafafa'
            }}
          />

          <div className="mt-3 flex flex-wrap gap-2">
            {[
              'HR onboarding flow',
              'Logistics shipment rules',
              'Weather alert pipeline',
            ].map((example) => (
              <button
                key={example}
                onClick={() => setPrompt(example)}
                className="px-3 py-1 rounded-full text-xs font-medium border border-violet-200 text-violet-600 bg-violet-50 hover:bg-violet-100 transition-colors cursor-pointer"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 pb-6 flex items-center justify-between">
          <p className="text-gray-400 text-xs">
            Enter to proceed
          </p>
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleProceed}
              disabled={!prompt.trim()}
              className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: prompt.trim()
                  ? '#5534A5'
                  : '#9ca3af',
              }}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
