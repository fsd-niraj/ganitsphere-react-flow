'use client'

import { Handle, Position, type NodeProps, type Node } from '@xyflow/react'

export type TriggerNodeType = Node<{ label: string }, 'trigger'>

export default function TriggerNode({ data }: NodeProps<TriggerNodeType>) {
  return (
    <div className="relative">
      <div
        className="flex items-center gap-2.5 px-5 py-2.5 rounded-full shadow-lg shadow-violet-500/30"
        style={{
          background: 'linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)',
          minWidth: 180,
        }}
      >
        <span className="text-lg">+</span>
        <span className="text-white text-sm font-semibold tracking-wide whitespace-nowrap">
          {data.label}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          background: '#5534A5',
          border: '2px solid white',
          width: 10,
          height: 10,
        }}
      />
    </div>
  )
}
