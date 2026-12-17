import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Workflow, WorkflowCreateRequest, WorkflowUpdateRequest } from '../models';

@Injectable({ providedIn: 'root' })
export class WorkflowService {
  private readonly apiUrl = `${environment.apiBaseUrl}/workflows`;

  constructor(private readonly http: HttpClient) {}

  getWorkflows(): Observable<Workflow[]> {
    return this.http.get<Workflow[]>(this.apiUrl);
  }

  getWorkflow(id: number): Observable<Workflow> {
    return this.http.get<Workflow>(`${this.apiUrl}/${id}`);
  }

  createWorkflow(request: WorkflowCreateRequest): Observable<Workflow> {
    return this.http.post<Workflow>(this.apiUrl, request);
  }

  updateWorkflow(id: number, request: WorkflowUpdateRequest): Observable<Workflow> {
    return this.http.put<Workflow>(`${this.apiUrl}/${id}`, request);
  }

  deleteWorkflow(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  setDefault(id: number): Observable<Workflow> {
    return this.http.patch<Workflow>(`${this.apiUrl}/${id}/default`, {});
  }
}
