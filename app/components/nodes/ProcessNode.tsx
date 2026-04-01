'use client'

import { Handle, Position, type NodeProps, type Node } from '@xyflow/react'

export type ProcessNodeType = Node<
  { label: string; description: string; color: string },
  'process'
>

export default function ProcessNode({ data }: NodeProps<ProcessNodeType>) {
  return (
    <div className="relative">
      <div
        className="bg-white rounded-xl shadow-md border border-gray-100"
        style={{
          minWidth: 200,
          borderLeft: `4px solid ${data.color || '#3b82f6'}`,
        }}
      >
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: data.color || '#3b82f6' }}
            />
            <span className="text-gray-900 text-sm font-semibold leading-tight">
              {data.label}
            </span>
          </div>
          {data.description && (
            <p className="text-gray-400 text-xs leading-tight pl-4">
              {data.description}
            </p>
          )}
        </div>
      </div>
      <Handle
        type="target"
        position={Position.Top}
        style={{
          background: data.color || '#3b82f6',
          border: '2px solid white',
          width: 10,
          height: 10,
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          background: data.color || '#3b82f6',
          border: '2px solid white',
          width: 10,
          height: 10,
        }}
      />
    </div>
  )
}
