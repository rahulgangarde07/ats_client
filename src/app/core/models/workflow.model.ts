export interface WorkflowRule {
  id: number;
  workflowId: number;
  round: string;
  minScore: number;
  maxScore: number;
  nextAction: 'next_round' | 'hr_review' | 'reject' | 'select';
  nextRound?: string;
  order: number;
}

export interface Workflow {
  id: number;
  name: string;
  description?: string;
  rules: WorkflowRule[];
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowCreateRequest {
  name: string;
  description?: string;
  rules: Omit<WorkflowRule, 'id' | 'workflowId'>[];
}

export interface WorkflowUpdateRequest extends Partial<WorkflowCreateRequest> {
  isDefault?: boolean;
}
