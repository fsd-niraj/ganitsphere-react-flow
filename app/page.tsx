'use client'

import { useState } from 'react'
import Navbar from './components/Navbar'
import CreateRuleModal from './components/CreateRuleModal'
import FlowCanvas from './components/FlowCanvas'

export default function RuleIntelligencePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasFlow, setHasFlow] = useState(false)
  const [prompt, setPrompt] = useState('')

  const handleProceed = (userPrompt: string) => {
    setPrompt(userPrompt)
    setIsModalOpen(false)
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setHasFlow(true)
    }, 500)
  }

  return (
    // <div
    //   className="min-h-screen flex items-center justify-center p-6"
    //   style={{ background: '#0f0f1a' }}
    // >
    <div>
      {/* <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(109,40,217,0.12) 0%, transparent 70%)',
        }}
      /> */}

      {/* <div className="relative w-full max-w-6xl"> */}
      <div className="">
        {/* <div className="bg-white rounded-2xl shadow-2xl overflow-hidden"> */}
        <div className="">
          <Navbar onCreateRule={() => setIsModalOpen(true)} />

          <div
            className="p-5"
            style={{ background: '#f7f8fc' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <h2 className="text-gray-900 font-bold text-xl tracking-tight">
                  Rule Management
                </h2>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ color: '#5534A5', background: '#f5f3ff' }}
                >
                  1
                </span>
              </div>
            </div>

            <FlowCanvas
              isGenerating={isGenerating}
              hasFlow={hasFlow}
              prompt={prompt}
            />
          </div>
        </div>
      </div>

      <CreateRuleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onProceed={handleProceed}
      />
    </div>
  )
}
