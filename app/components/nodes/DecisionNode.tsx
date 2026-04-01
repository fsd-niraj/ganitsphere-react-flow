'use client'

import { Handle, Position, type NodeProps, type Node } from '@xyflow/react'

export type DecisionNodeType = Node<{ label: string }, 'decision'>

export default function DecisionNode({ data }: NodeProps<DecisionNodeType>) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 160, height: 96 }}>
      <div
        className="absolute inset-0 shadow-lg"
        style={{
          backgroundColor: '#fbbf24',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        }}
      />
      <span
        className="relative z-10 text-amber-900 font-bold text-center leading-tight"
        style={{ fontSize: 11, maxWidth: 100 }}
      >
        {data.label}
      </span>

      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: '#f59e0b',
          border: '2px solid white',
          width: 10,
          height: 10,
          top: 0,
        }}
      />
      <Handle
        type="source"
        id="yes"
        position={Position.Left}
        style={{
          background: '#8b5cf6',
          border: '2px solid white',
          width: 10,
          height: 10,
          left: 0,
        }}
      />
      <Handle
        type="source"
        id="no"
        position={Position.Right}
        style={{
          background: '#f59e0b',
          border: '2px solid white',
          width: 10,
          height: 10,
          right: 0,
        }}
      />
    </div>
  )
}
