import { AutomationAction } from '../types/workflow';

const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_pdf', label: 'Generate PDF', params: ['template', 'filename'] },
  { id: 'slack_notify', label: 'Slack Notification', params: ['channel', 'message'] },
];

export const mockApi = {
  getAutomations: async (): Promise<AutomationAction[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_AUTOMATIONS), 200));
  },

  simulateWorkflow: async (nodes: any[], edges: any[]): Promise<string[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const logs: string[] = [];
        logs.push('🚀 Starting Workflow Simulation...');

        // 1. Validation: Find Start Node
        const startNode = nodes.find((n) => n.data.type === 'start');
        if (!startNode) {
          logs.push('❌ Error: No Start Node found.');
          logs.push('⚠️ Rule: Workflow must have exactly one entry point.');
          return resolve(logs);
        }

        // 2. Validation: Check if Start Node has incoming edges (Source: 34)
        const incomingToStart = edges.some(e => e.target === startNode.id);
        if (incomingToStart) {
           logs.push('❌ Error: Start Node cannot have incoming connections.');
           return resolve(logs);
        }

        logs.push(`✅ Start Node: "${startNode.data.label}" initialized.`);
        if (startNode.data.metadata) logs.push(`   📄 Metadata loaded: ${startNode.data.metadata}`);

        // 3. Graph Traversal (BFS)
        let queue = [startNode];
        const visited = new Set();
        let stepCount = 0;

        while (queue.length > 0) {
          const current = queue.shift();
          if (visited.has(current.id)) continue;
          visited.add(current.id);
          stepCount++;

          // Log Action based on Type
          if (current.data.type === 'task') {
             logs.push(`👤 Task Step [${stepCount}]: "${current.data.label}" assigned to ${current.data.assignee || 'Unassigned'}`);
          } else if (current.data.type === 'approval') {
             logs.push(`⚖️ Approval Step [${stepCount}]: Pending ${current.data.approverRole || 'Manager'} review.`);
             if (current.data.autoApproveThreshold) logs.push(`   ⚡ Auto-approve if score > ${current.data.autoApproveThreshold}`);
          } else if (current.data.type === 'automated') {
             logs.push(`🤖 Automation [${stepCount}]: Triggering "${current.data.actionId || 'None'}"...`);
             if (current.data.actionParams) logs.push(`   📤 Params: ${JSON.stringify(current.data.actionParams)}`);
          } else if (current.data.type === 'end') {
             logs.push(`🏁 Workflow Ended: "${current.data.endMessage || 'Completed'}"`);
             if (current.data.isSummary) logs.push('   📊 Generating Summary Report...');
          }

          // Find Next Nodes
          const connectedEdges = edges.filter((e) => e.source === current.id);
          const nextNodes = connectedEdges.map((e) => nodes.find((n) => n.id === e.target)).filter(Boolean);
          queue.push(...nextNodes);
        }

        logs.push(`✨ Simulation complete. Processed ${stepCount} steps.`);
        resolve(logs);
      }, 1000);
    });
  },
};
