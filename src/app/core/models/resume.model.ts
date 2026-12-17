export enum UploadStatus {
  Pending = 'pending',
  Uploading = 'uploading',
  Success = 'success',
  Failed = 'failed',
  Duplicate = 'duplicate'
}

export interface ResumeUploadItem {
  file: File;
  status: UploadStatus;
  progress: number;
  errorMessage?: string;
  candidateId?: number;
}

export interface ResumeUploadResponse {
  candidateId: number;
  fileName: string;
  status: string;
  message?: string;
}

export interface ResumeFile {
  id: number;
  candidateId: number;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  downloadUrl: string;
}
