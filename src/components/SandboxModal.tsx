import React, { useState } from 'react';
import { X, PlayCircle, Terminal } from 'lucide-react';
import { useStore } from '../store/useStore';
import { mockApi } from '../api/mockApi';

const SandboxModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { nodes, edges } = useStore();
  const [logs, setLogs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const runSimulation = async () => {
    setLogs([]);
    setIsLoading(true);
    const results = await mockApi.simulateWorkflow(nodes, edges);
    setLogs(results);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-[600px] h-[500px] flex flex-col overflow-hidden animate-fade-in">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-2">
            <Terminal size={20} className="text-gray-700" />
            <h2 className="font-bold text-gray-800">Workflow Sandbox</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded"><X size={20} /></button>
        </div>

        <div className="flex-1 bg-gray-900 p-4 font-mono text-sm overflow-y-auto">
          {logs.length === 0 && !isLoading && (
            <div className="text-gray-500 text-center mt-20">Click Run to test your flow...</div>
          )}
          {logs.map((log, i) => (
            <div key={i} className="mb-2 text-green-400 border-l-2 border-green-700 pl-2">
              <span className="text-gray-500 text-xs mr-2">[{new Date().toLocaleTimeString()}]</span>
              {log}
            </div>
          ))}
          {isLoading && <div className="text-yellow-400 animate-pulse">Running simulation...</div>}
        </div>

        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <button 
            onClick={runSimulation}
            disabled={isLoading}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <PlayCircle size={18} />
            {isLoading ? 'Processing...' : 'Run Simulation'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SandboxModal;
