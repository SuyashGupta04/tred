import React, { useRef, useCallback, useState, useMemo } from 'react';
import ReactFlow, { ReactFlowProvider, Background, Controls, MiniMap, useReactFlow } from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import SettingsPanel from './components/SettingsPanel';
import SandboxModal from './components/SandboxModal';
import CustomNode from './nodes/CustomNode';
import { v4 as uuidv4 } from 'uuid';
import { Play } from 'lucide-react';

const AppContent = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setSelectedNodeId } = useStore();
  const [isSandboxOpen, setSandboxOpen] = useState(false);
  const { project } = useReactFlow(); 

  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const createNode = (type: string, position: { x: number, y: number }) => ({
    id: uuidv4(),
    type: 'custom',
    position,
    data: { label: `New ${type}`, type },
  });

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowWrapper.current) return;
      
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });
      addNode(createNode(type, position));
    },
    [addNode, project]
  );

  const onSidebarClick = useCallback((type: string) => {
    // Add somewhat randomly near center
    const position = { x: 300 + Math.random() * 50, y: 150 + Math.random() * 50 };
    addNode(createNode(type, position));
  }, [addNode]);

  return (
    <div className="flex h-screen w-screen bg-gray-100 font-sans text-gray-900 overflow-hidden">
      <Sidebar onAddNode={onSidebarClick} />
      
      <div className="flex-1 flex flex-col relative h-full">
        <header className="h-14 bg-white border-b flex items-center justify-between px-6 z-30 shadow-sm shrink-0">
          <h2 className="font-semibold text-gray-700">HR Workflow Designer</h2>
          <button 
            onClick={() => setSandboxOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-blue-700 active:bg-blue-800 transition-all shadow-sm"
          >
            <Play size={16} fill="currentColor" /> Test Workflow
          </button>
        </header>

        <div className="flex-1 w-full h-full relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(null)}
            onDrop={onDrop}
            onDragOver={onDragOver}
            fitView
          >
            <Background color="#e1e1e5" gap={20} />
            <Controls className="bg-white p-1 border shadow-md rounded-md" />
            <MiniMap className="border shadow-md rounded-md overflow-hidden" style={{ height: 100 }} zoomable pannable />
          </ReactFlow>
        </div>
      </div>

      <SettingsPanel />
      <SandboxModal isOpen={isSandboxOpen} onClose={() => setSandboxOpen(false)} />
    </div>
  );
};

const App = () => (
  <ReactFlowProvider>
    <AppContent />
  </ReactFlowProvider>
);

export default App;
