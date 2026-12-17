import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Candidate, CandidateListResponse, CandidateFilters,
  CandidateBulkAction, CandidateTimeline
} from '../models';

@Injectable({ providedIn: 'root' })
export class CandidateService {
  private readonly apiUrl = `${environment.apiBaseUrl}/candidates`;

  constructor(private readonly http: HttpClient) {}

  getCandidates(filters?: CandidateFilters): Observable<CandidateListResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            params = params.set(key, value.join(','));
          } else {
            params = params.set(key, String(value));
          }
        }
      });
    }
    return this.http.get<CandidateListResponse>(this.apiUrl, { params });
  }

  getCandidate(id: number): Observable<Candidate> {
    return this.http.get<Candidate>(`${this.apiUrl}/${id}`);
  }

  getCandidateTimeline(id: number): Observable<CandidateTimeline[]> {
    return this.http.get<CandidateTimeline[]>(`${this.apiUrl}/${id}/timeline`);
  }

  bulkAction(action: CandidateBulkAction): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/bulk-action`, action);
  }

  shortlist(id: number): Observable<Candidate> {
    return this.http.patch<Candidate>(`${this.apiUrl}/${id}/shortlist`, {});
  }

  reject(id: number): Observable<Candidate> {
    return this.http.patch<Candidate>(`${this.apiUrl}/${id}/reject`, {});
  }

  moveToNextStage(id: number): Observable<Candidate> {
    return this.http.patch<Candidate>(`${this.apiUrl}/${id}/next-stage`, {});
  }
}
