import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EmailDraft, EmailDraftUpdateRequest, EmailListResponse, EmailFilters } from '../models';

@Injectable({ providedIn: 'root' })
export class EmailService {
  private readonly apiUrl = `${environment.apiBaseUrl}/emails`;

  constructor(private readonly http: HttpClient) {}

  getEmails(filters?: EmailFilters): Observable<EmailListResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<EmailListResponse>(this.apiUrl, { params });
  }

  getEmail(id: number): Observable<EmailDraft> {
    return this.http.get<EmailDraft>(`${this.apiUrl}/${id}`);
  }

  updateEmail(id: number, data: EmailDraftUpdateRequest): Observable<EmailDraft> {
    return this.http.put<EmailDraft>(`${this.apiUrl}/${id}`, data);
  }

  approveEmail(id: number): Observable<EmailDraft> {
    return this.http.patch<EmailDraft>(`${this.apiUrl}/${id}/approve`, {});
  }

  sendEmail(id: number): Observable<EmailDraft> {
    return this.http.post<EmailDraft>(`${this.apiUrl}/${id}/send`, {});
  }

  generateDraft(candidateId: number, type: string): Observable<EmailDraft> {
    return this.http.post<EmailDraft>(`${this.apiUrl}/generate`, {
      candidateId,
      type
    });
  }
}
