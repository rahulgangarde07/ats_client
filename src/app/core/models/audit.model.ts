export interface AuditEntry {
  id: number;
  userId: number;
  userName: string;
  action: string;
  entityType: string;
  entityId: number;
  description: string;
  previousValue?: string;
  newValue?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface AuditListResponse {
  entries: AuditEntry[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuditFilters {
  entityType?: string;
  entityId?: number;
  userId?: number;
  action?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}
