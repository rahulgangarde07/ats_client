import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ResumeUploadResponse, ResumeFile } from '../models';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private readonly apiUrl = `${environment.apiBaseUrl}/resumes`;

  constructor(private readonly http: HttpClient) {}

  uploadResume(file: File, jobId: number): Observable<HttpEvent<ResumeUploadResponse>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('jobId', jobId.toString());

    const req = new HttpRequest('POST', `${this.apiUrl}/upload`, formData, {
      reportProgress: true
    });

    return this.http.request<ResumeUploadResponse>(req);
  }

  uploadMultiple(files: File[], jobId: number): Observable<HttpEvent<ResumeUploadResponse[]>> {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('jobId', jobId.toString());

    const req = new HttpRequest('POST', `${this.apiUrl}/upload-multiple`, formData, {
      reportProgress: true
    });

    return this.http.request<ResumeUploadResponse[]>(req);
  }

  getResumeFile(candidateId: number): Observable<ResumeFile> {
    return this.http.get<ResumeFile>(`${this.apiUrl}/${candidateId}`);
  }

  downloadResume(candidateId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${candidateId}/download`, {
      responseType: 'blob'
    });
  }

  checkDuplicate(fileName: string, jobId: number): Observable<{ isDuplicate: boolean }> {
    return this.http.post<{ isDuplicate: boolean }>(`${this.apiUrl}/check-duplicate`, {
      fileName,
      jobId
    });
  }
}
