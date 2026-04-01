'use client'

import { useCallback, useRef, useState } from 'react'
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  useReactFlow,
  type Node,
  type Edge,
  type NodeChange,
  type EdgeChange,
  type Connection,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import TriggerNode from './nodes/TriggerNode'
import ProcessNode from './nodes/ProcessNode'
import DecisionNode from './nodes/DecisionNode'
import EndNode from './nodes/EndNode'
import { STATIC_EDGES, STATIC_NODES } from './nodes/data'

const nodeTypes = {
  trigger: TriggerNode,
  process: ProcessNode,
  decision: DecisionNode,
  end: EndNode,
}

interface PendingNode {
  sourceId: string
  sourceHandleId: string | null
  screenX: number
  screenY: number
  flowPosition: { x: number; y: number }
}

interface FlowCanvasProps {
  isGenerating: boolean
  hasFlow: boolean
  prompt: string
}

function FlowEditor({ isGenerating, hasFlow, prompt }: FlowCanvasProps) {
  const { screenToFlowPosition } = useReactFlow()
  const [nodes, setNodes] = useState<Node[]>(STATIC_NODES)
  const [edges, setEdges] = useState<Edge[]>(STATIC_EDGES)
  const [pendingNode, setPendingNode] = useState<PendingNode | null>(null)
  const [newLabel, setNewLabel] = useState('')
  const labelInputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  )
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  )
  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) =>
        addEdge({ ...connection, animated: true, style: { stroke: '#5534A5', strokeWidth: 2 } }, eds)
      ),
    []
  )

  const onConnectEnd = useCallback(
    (event: MouseEvent | TouchEvent, connectionState: any) => {
      if (connectionState.isValid) return
      if (!connectionState.fromNode) return

      const { clientX, clientY } =
        'changedTouches' in event ? event.changedTouches[0] : (event as MouseEvent)

      const flowPos = screenToFlowPosition({ x: clientX, y: clientY })

      setPendingNode({
        sourceId: connectionState.fromNode.id,
        sourceHandleId: connectionState.fromHandle?.id ?? null,
        screenX: clientX,
        screenY: clientY,
        flowPosition: flowPos,
      })
      setNewLabel('')
      setTimeout(() => labelInputRef.current?.focus(), 60)
    },
    [screenToFlowPosition]
  )

  const handleCreateNode = useCallback(() => {
    if (!pendingNode || !newLabel.trim()) return

    const newId = `node-${Date.now()}`
    const newNode: Node = {
      id: newId,
      type: 'process',
      position: pendingNode.flowPosition,
      data: { label: newLabel.trim(), description: '', color: '#5534A5' },
    }
    const newEdge: Edge = {
      id: `e-${pendingNode.sourceId}-${newId}`,
      source: pendingNode.sourceId,
      ...(pendingNode.sourceHandleId ? { sourceHandle: pendingNode.sourceHandleId } : {}),
      target: newId,
      animated: true,
      style: { stroke: '#5534A5', strokeWidth: 2 },
    }

    setNodes((nds) => [...nds, newNode])
    setEdges((eds) => [...eds, newEdge])
    setPendingNode(null)
    setNewLabel('')
  }, [pendingNode, newLabel])

  const handleCancelNode = useCallback(() => {
    setPendingNode(null)
    setNewLabel('')
  }, [])

  const inputStyle = pendingNode
    ? {
      position: 'fixed' as const,
      left: Math.min(pendingNode.screenX + 12, window.innerWidth - 264),
      top: Math.min(pendingNode.screenY - 10, window.innerHeight - 130),
      zIndex: 9999,
    }
    : {}

  return (
    <div
      ref={containerRef}
      className="relative rounded-xl overflow-hidden border border-gray-200"
      style={{ height: 620, background: '#f4f6fb' }}
    >
      {/* {hasFlow && !isGenerating && (
        <div className="absolute top-3 right-3 z-10 text-xs text-gray-400 bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-gray-200 select-none">
          Drag handle to create · Select + Delete to remove
        </div>
      )} */}

      {isGenerating && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 rounded-full border-4 border-violet-100" />
              <div
                className="absolute inset-0 rounded-full border-4 border-t-violet-600 border-r-transparent border-b-transparent border-l-transparent"
                style={{ animation: 'spin 0.9s linear infinite' }}
              />
            </div>
            <div className="text-center">
              <p className="text-gray-800 font-semibold text-sm">Generating flow...</p>
              <p className="text-gray-400 text-xs mt-1 max-w-xs text-center">{prompt}</p>
            </div>
            <div className="flex gap-1 mt-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-violet-500"
                  style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {!isGenerating && !hasFlow && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-3 opacity-40">
            <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-400 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm font-medium">
              Click &ldquo;Create New Rule&rdquo; to generate a flow
            </p>
          </div>
        </div>
      )}

      <div
        className="w-full h-full"
        style={{
          opacity: hasFlow && !isGenerating ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: hasFlow && !isGenerating ? 'auto' : 'none',
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onConnectEnd={onConnectEnd}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          deleteKeyCode={['Backspace', 'Delete']}
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={18} size={1.5} color="#c7d2fe" />
          <Controls
            style={{
              bottom: 16,
              right: 16,
              left: 'auto',
              top: 'auto',
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
              borderRadius: 12,
              border: '1px solid #e5e7eb',
              background: 'white',
            }}
          />
        </ReactFlow>
      </div>

      {pendingNode && (
        <div
          style={inputStyle}
          className="bg-white rounded-xl shadow-2xl border border-violet-200 p-3 w-60"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 rounded-lg bg-violet-100 flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="#5534A5" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-gray-700 text-xs font-semibold">New Node</span>
          </div>
          <input
            ref={labelInputRef}
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreateNode()
              if (e.key === 'Escape') handleCancelNode()
            }}
            placeholder="Enter node label..."
            className="w-full text-xs rounded-lg border border-gray-200 px-3 py-2 outline-none text-gray-800 placeholder-gray-400"
            style={{ fontFamily: 'inherit' }}
            onFocus={(e) => {
              e.target.style.borderColor = '#5534A5'
              e.target.style.boxShadow = '0 0 0 2px rgba(124,58,237,0.15)'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e5e7eb'
              e.target.style.boxShadow = 'none'
            }}
          />
          <div className="flex gap-1.5 mt-2">
            <button
              onClick={handleCancelNode}
              className="flex-1 py-1.5 text-xs font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateNode}
              disabled={!newLabel.trim()}
              className="flex-1 py-1.5 text-xs font-semibold text-white rounded-lg transition-all cursor-pointer disabled:opacity-40"
              style={{
                background: newLabel.trim()
                  ? 'linear-gradient(135deg, #5534A5, #6d28d9)'
                  : '#9ca3af',
              }}
            >
              Create
            </button>
          </div>
          <p className="text-gray-400 text-[10px] text-center mt-1.5">Enter to create · Esc to cancel</p>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default function FlowCanvas(props: FlowCanvasProps) {
  return (
    <ReactFlowProvider>
      <FlowEditor {...props} />
    </ReactFlowProvider>
  )
}
