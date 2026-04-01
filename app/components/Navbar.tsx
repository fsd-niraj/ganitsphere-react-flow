'use client'

import { useState } from 'react'

const NAV_TABS = ['Dashboard', 'Rule Management', 'Organization', 'Templates'] as const
type Tab = (typeof NAV_TABS)[number]

interface NavbarProps {
  onCreateRule: () => void
}

export default function Navbar({ onCreateRule }: NavbarProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Dashboard')

  return (
    <div className="border-b border-gray-100 bg-white">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="text-gray-900 font-semibold text-sm tracking-tight whitespace-nowrap">
            Rule Intelligence Platform
          </span>
        </div>

        <nav className="flex items-end gap-1 h-full">
          {NAV_TABS.map((tab) => {
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="relative flex items-center gap-1.5 px-4 h-full text-sm transition-colors cursor-pointer"
                style={{ color: isActive ? '#1f2937' : '#9ca3af' }}
              >
                <span className={`font-${isActive ? 'semibold' : 'medium'} whitespace-nowrap`}>
                  {tab}
                </span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-t-full"
                    style={{ background: '#5534A5' }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={onCreateRule}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all cursor-pointer"
            style={{
              backgroundColor: '#5534A5',
            }}
          >
            <span>Create New Rule</span>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
              +
            </span>
          </button>

          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden shadow-sm"
            style={{ backgroundColor: '#5534A5' }}
          >
            NP
          </div>
        </div>
      </div>
    </div>
  )
}
