import React from 'react';
import { Play, FileText, CheckCircle, Settings, Flag, PlusCircle } from 'lucide-react';

interface SidebarProps {
  onAddNode: (type: string) => void;
}

const Sidebar = ({ onAddNode }: SidebarProps) => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const items = [
    { type: 'start', label: 'Start', icon: Play, color: 'text-green-600', border: 'hover:border-green-500' },
    { type: 'task', label: 'Task', icon: FileText, color: 'text-blue-600', border: 'hover:border-blue-500' },
    { type: 'approval', label: 'Approval', icon: CheckCircle, color: 'text-purple-600', border: 'hover:border-purple-500' },
    { type: 'automated', label: 'Automation', icon: Settings, color: 'text-orange-600', border: 'hover:border-orange-500' },
    { type: 'end', label: 'End', icon: Flag, color: 'text-red-600', border: 'hover:border-red-500' },
  ];

  return (
    <aside className="w-64 bg-white border-r h-full flex flex-col shadow-sm z-20 relative">
      <div className="p-4 border-b">
        <h1 className="font-bold text-xl text-gray-800 flex items-center gap-2">
          <span className="bg-blue-600 text-white p-1 rounded">HR</span> Flow
        </h1>
        <p className="text-xs text-gray-500 mt-1">Drag or Click to add</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="text-xs font-semibold text-gray-400 uppercase mb-2">Nodes</div>
        
        {items.map((item) => (
          <div 
            key={item.type}
            onDragStart={(event) => onDragStart(event, item.type)} 
            onClick={() => onAddNode(item.type)}
            draggable 
            className={`group flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-grab active:cursor-grabbing hover:shadow-md bg-white transition-all ${item.border}`}
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} className={item.color} />
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{item.label}</span>
            </div>
            <PlusCircle size={16} className="text-gray-300 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t text-xs text-gray-400 text-center">
        Prototype v1.0
      </div>
    </aside>
  );
};

export default Sidebar;
