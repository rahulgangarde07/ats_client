import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { InterviewFeedback, FeedbackSubmitRequest, FeedbackResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private readonly apiUrl = `${environment.apiBaseUrl}/feedback`;

  constructor(private readonly http: HttpClient) {}

  submitFeedback(request: FeedbackSubmitRequest): Observable<FeedbackResponse> {
    return this.http.post<FeedbackResponse>(this.apiUrl, request);
  }

  getFeedback(interviewId: number): Observable<InterviewFeedback> {
    return this.http.get<InterviewFeedback>(`${this.apiUrl}/interview/${interviewId}`);
  }

  getFeedbacksByCandidate(candidateId: number): Observable<InterviewFeedback[]> {
    return this.http.get<InterviewFeedback[]>(`${this.apiUrl}/candidate/${candidateId}`);
  }
}
