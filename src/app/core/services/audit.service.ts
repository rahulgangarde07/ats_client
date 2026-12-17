import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuditListResponse, AuditFilters } from '../models';

@Injectable({ providedIn: 'root' })
export class AuditService {
  private readonly apiUrl = `${environment.apiBaseUrl}/audit`;

  constructor(private readonly http: HttpClient) {}

  getAuditLog(filters?: AuditFilters): Observable<AuditListResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<AuditListResponse>(this.apiUrl, { params });
  }

  getEntityAudit(entityType: string, entityId: number): Observable<AuditListResponse> {
    return this.http.get<AuditListResponse>(
      `${this.apiUrl}/${entityType}/${entityId}`
    );
  }
}
