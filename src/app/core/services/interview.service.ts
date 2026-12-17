import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Interview, InterviewScheduleRequest, InterviewListResponse,
  InterviewFilters, InterviewQuestionsResponse, InterviewQuestion,
  QuestionUpdateRequest, QuestionCreateRequest
} from '../models';

@Injectable({ providedIn: 'root' })
export class InterviewService {
  private readonly apiUrl = `${environment.apiBaseUrl}/interviews`;

  constructor(private readonly http: HttpClient) {}

  getInterviews(filters?: InterviewFilters): Observable<InterviewListResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<InterviewListResponse>(this.apiUrl, { params });
  }

  getInterview(id: number): Observable<Interview> {
    return this.http.get<Interview>(`${this.apiUrl}/${id}`);
  }

  scheduleInterview(request: InterviewScheduleRequest): Observable<Interview> {
    return this.http.post<Interview>(this.apiUrl, request);
  }

  updateInterview(id: number, data: Partial<InterviewScheduleRequest>): Observable<Interview> {
    return this.http.put<Interview>(`${this.apiUrl}/${id}`, data);
  }

  cancelInterview(id: number): Observable<Interview> {
    return this.http.patch<Interview>(`${this.apiUrl}/${id}/cancel`, {});
  }

  getQuestions(interviewId: number): Observable<InterviewQuestionsResponse> {
    return this.http.get<InterviewQuestionsResponse>(
      `${this.apiUrl}/${interviewId}/questions`
    );
  }

  generateQuestions(interviewId: number): Observable<InterviewQuestionsResponse> {
    return this.http.post<InterviewQuestionsResponse>(
      `${this.apiUrl}/${interviewId}/questions/generate`, {}
    );
  }

  updateQuestion(
    interviewId: number,
    questionId: number,
    data: QuestionUpdateRequest
  ): Observable<InterviewQuestion> {
    return this.http.put<InterviewQuestion>(
      `${this.apiUrl}/${interviewId}/questions/${questionId}`, data
    );
  }

  addQuestion(request: QuestionCreateRequest): Observable<InterviewQuestion> {
    return this.http.post<InterviewQuestion>(
      `${this.apiUrl}/${request.interviewId}/questions`, request
    );
  }

  deleteQuestion(interviewId: number, questionId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${interviewId}/questions/${questionId}`
    );
  }
}
