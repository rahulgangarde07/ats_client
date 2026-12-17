export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface SearchParams {
  query: string;
  type?: 'candidate' | 'job' | 'interviewer';
}

export interface GlobalSearchResult {
  id: number;
  type: 'candidate' | 'job' | 'interviewer';
  title: string;
  subtitle: string;
  link: string;
}
