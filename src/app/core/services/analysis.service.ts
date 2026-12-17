import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResumeAnalysis, AnalysisListResponse, AnalysisFilters } from '../models';

@Injectable({ providedIn: 'root' })
export class AnalysisService {
  private readonly apiUrl = `${environment.apiBaseUrl}/analysis`;

  constructor(private readonly http: HttpClient) {}

  getAnalyses(filters?: AnalysisFilters): Observable<AnalysisListResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<AnalysisListResponse>(this.apiUrl, { params });
  }

  getAnalysis(candidateId: number): Observable<ResumeAnalysis> {
    return this.http.get<ResumeAnalysis>(`${this.apiUrl}/candidate/${candidateId}`);
  }

  triggerAnalysis(candidateId: number, jobId: number): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/trigger`, {
      candidateId,
      jobId
    });
  }
}
