'use client'

import { Handle, Position, type NodeProps, type Node } from '@xyflow/react'

export type EndNodeType = Node<{ label: string }, 'end'>

export default function EndNode({ data, selected }: NodeProps<EndNodeType>) {
  return (
    <div className="relative flex flex-col items-center gap-1">
      <div
        className="flex flex-col items-center justify-center rounded-full"
        style={{
          width: 88,
          height: 88,
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          boxShadow: selected
            ? '0 0 0 3px #10b981, 0 4px 20px rgba(16,185,129,0.5)'
            : '0 4px 12px rgba(16,185,129,0.3)',
          transition: 'box-shadow 0.15s ease',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="text-emerald-700 text-xs font-semibold text-center whitespace-nowrap">
        {data.label}
      </span>
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: '#10b981',
          border: '2px solid white',
          width: 10,
          height: 10,
        }}
      />
    </div>
  )
}
