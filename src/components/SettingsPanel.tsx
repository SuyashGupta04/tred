import React, { useEffect, useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { useForm } from 'react-hook-form';
import { mockApi } from '../api/mockApi';
import { AutomationAction } from '../types/workflow';

const SettingsPanel = () => {
  const { nodes, selectedNodeId, updateNodeData } = useStore();
  
  // Anti-Crash Fix: Memoize selected node
  const selectedNode = useMemo(() => 
    nodes.find((n) => n.id === selectedNodeId), 
    [nodes, selectedNodeId]
  );

  const { register, handleSubmit, reset, watch, setValue } = useForm();
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const selectedActionId = watch('actionId');

  useEffect(() => {
    mockApi.getAutomations().then(setAutomations);
  }, []);

  // Anti-Loop Fix: Only reset when ID changes
  useEffect(() => {
    if (selectedNodeId && nodes) {
      const node = nodes.find(n => n.id === selectedNodeId);
      if (node) reset(node.data);
    }
  }, [selectedNodeId, reset]); 

  // Auto-save
  useEffect(() => {
    const subscription = watch((value) => {
      if (selectedNodeId) {
        updateNodeData(selectedNodeId, value);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, selectedNodeId, updateNodeData]);

  if (!selectedNodeId || !selectedNode) {
    return (
      <div className="w-80 bg-gray-50 border-l p-6 flex flex-col items-center justify-center text-center text-gray-500">
        <p>Select a node to configure settings</p>
      </div>
    );
  }

  const type = selectedNode.data.type;
  const currentAction = automations.find(a => a.id === selectedActionId);

  return (
    <div className="w-80 bg-white border-l h-full overflow-y-auto shadow-xl z-20 flex flex-col">
      <div className="p-4 border-b bg-gray-50">
        <h2 className="font-bold text-gray-800 capitalize flex items-center gap-2">
          {type} Node
        </h2>
        <p className="text-xs text-gray-500 mt-1">ID: {selectedNodeId.slice(0, 8)}...</p>
      </div>

      <form className="p-4 space-y-5 flex-1">
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Title</label>
          <input {...register('label')} className="w-full border border-gray-300 rounded-md p-2 text-sm" />
        </div>

        {type === 'start' && (
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Metadata (JSON)</label>
            <textarea {...register('metadata')} className="w-full border border-gray-300 rounded-md p-2 text-sm font-mono h-24" placeholder='{"key": "value"}' />
          </div>
        )}

        {type === 'task' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Description</label>
              <textarea {...register('description')} className="w-full border border-gray-300 rounded-md p-2 text-sm" rows={3} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Assignee</label>
              <input {...register('assignee')} placeholder="email@company.com" className="w-full border border-gray-300 rounded-md p-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Due Date</label>
              <input type="date" {...register('dueDate')} className="w-full border border-gray-300 rounded-md p-2 text-sm" />
            </div>
          </>
        )}

        {type === 'approval' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Approver Role</label>
              <select {...register('approverRole')} className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white">
                <option value="Manager">Manager</option>
                <option value="Director">Director</option>
                <option value="HRBP">HRBP</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Threshold Score</label>
              <input type="number" {...register('autoApproveThreshold', { valueAsNumber: true })} className="w-full border border-gray-300 rounded-md p-2 text-sm" />
            </div>
          </>
        )}

        {type === 'automated' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Action</label>
              <select {...register('actionId')} className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white">
                <option value="">Select Action...</option>
                {automations.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
              </select>
            </div>
            {currentAction && (
              <div className="bg-gray-50 p-3 rounded-md border mt-2">
                <p className="text-xs font-semibold text-gray-500 mb-2">PARAMETERS</p>
                {currentAction.params.map((param) => (
                  <div key={param} className="mb-2">
                    <label className="block text-[10px] text-gray-600 mb-1 capitalize">{param}</label>
                    <input {...register(`actionParams.${param}`)} className="w-full border rounded px-2 py-1 text-xs" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {type === 'end' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Completion Message</label>
              <textarea {...register('endMessage')} className="w-full border border-gray-300 rounded-md p-2 text-sm" rows={3}></textarea>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" {...register('isSummary')} id="isSummary" className="w-4 h-4 text-blue-600 rounded" />
              <label htmlFor="isSummary" className="text-sm text-gray-700">Show Summary Report</label>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default SettingsPanel;
