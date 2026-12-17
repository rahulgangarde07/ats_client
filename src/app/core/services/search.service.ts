import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GlobalSearchResult } from '../models';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly apiUrl = `${environment.apiBaseUrl}/search`;

  constructor(private readonly http: HttpClient) {}

  search(query: string): Observable<GlobalSearchResult[]> {
    return this.http.get<GlobalSearchResult[]>(this.apiUrl, {
      params: { q: query }
    });
  }
}
