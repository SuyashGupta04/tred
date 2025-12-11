export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface WorkflowNodeData {
  label: string;
  type: NodeType;
  
  // Start Node [Source: 38]
  metadata?: string; 

  // Task Node [Source: 41]
  description?: string; 
  assignee?: string;    
  dueDate?: string;     

  // Approval Node [Source: 47]
  approverRole?: string;        
  autoApproveThreshold?: number; 

  // Automated Node [Source: 51]
  actionId?: string;       
  actionParams?: Record<string, string>; 

  // End Node [Source: 55]
  endMessage?: string; 
  isSummary?: boolean; 
}

export interface AutomationAction {
  id: string;
  label: string;
  params: string[]; 
}
