import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play, FileText, CheckCircle, Settings, Flag } from 'lucide-react';
import { WorkflowNodeData } from '../types/workflow';
import { clsx } from 'clsx';

const Icons = {
  start: Play,
  task: FileText,
  approval: CheckCircle,
  automated: Settings,
  end: Flag
};

const CustomNode = ({ data, selected }: NodeProps<WorkflowNodeData>) => {
  const Icon = Icons[data.type] || FileText;
  
  return (
    <div className={clsx(
      "w-[220px] shadow-lg rounded-xl border-2 bg-white transition-all overflow-hidden",
      selected ? "ring-2 ring-blue-500 border-blue-500" : "border-gray-200 hover:border-blue-300"
    )}>
      {data.type !== 'start' && <Handle type="target" position={Position.Top} className="!bg-gray-400 !w-3 !h-3" />}
      
      {/* Header */}
      <div className={clsx("p-3 flex items-center gap-3 border-b bg-gray-50")}>
        <div className={clsx("p-2 rounded-lg bg-white shadow-sm border")}>
          <Icon size={16} className="text-gray-700" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-900 truncate" title={data.label}>{data.label}</h3>
          <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">{data.type}</p>
        </div>
      </div>

      {/* Body / Details */}
      <div className="p-3 space-y-2">
        {data.type === 'task' && data.assignee && (
           <div className="text-xs text-gray-600 bg-blue-50 p-1.5 rounded border border-blue-100 flex items-center gap-1">
             <span>👤</span> <span className="truncate">{data.assignee}</span>
           </div>
        )}
        
        {data.type === 'approval' && data.approverRole && (
           <div className="text-xs text-gray-600 bg-purple-50 p-1.5 rounded border border-purple-100 flex items-center gap-1">
             <span>⚖️</span> <span>Role: {data.approverRole}</span>
           </div>
        )}

        {data.type === 'automated' && data.actionId && (
           <div className="text-xs text-gray-600 bg-orange-50 p-1.5 rounded border border-orange-100 flex items-center gap-1">
             <span>⚙️</span> <span className="truncate">Action: {data.actionId}</span>
           </div>
        )}

        {data.type === 'end' && (
           <div className="text-xs text-gray-500 italic">
             {data.isSummary ? "📊 Generates Summary" : "Ends Workflow"}
           </div>
        )}
      </div>

      {data.type !== 'end' && <Handle type="source" position={Position.Bottom} className="!bg-gray-400 !w-3 !h-3" />}
    </div>
  );
};

export default memo(CustomNode);
