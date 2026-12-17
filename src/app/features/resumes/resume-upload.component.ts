import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatListModule } from '@angular/material/list';
import { HttpEventType } from '@angular/common/http';
import { ResumeService } from '../../core/services/resume.service';
import { JobService } from '../../core/services/job.service';
import { UploadStatus, ResumeUploadItem } from '../../core/models';
import { Job } from '../../core/models';

@Component({
  selector: 'app-resume-upload',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule,
    MatProgressBarModule, MatSelectModule, MatFormFieldModule,
    MatSnackBarModule, MatListModule
  ],
  templateUrl: './resume-upload.component.html',
  styleUrl: './resume-upload.component.scss'
})
export class ResumeUploadComponent {
  files = signal<ResumeUploadItem[]>([]);
  jobs = signal<Job[]>([]);
  selectedJobId: number | null = null;
  isDragOver = signal(false);

  readonly allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];
  readonly UploadStatus = UploadStatus;

  constructor(
    private readonly resumeService: ResumeService,
    private readonly jobService: JobService,
    private readonly snackBar: MatSnackBar
  ) {
    this.loadJobs();
  }

  private loadJobs(): void {
    this.jobService.getJobs({ status: 'open' as any, pageSize: 100 }).subscribe(
      response => this.jobs.set(response.jobs)
    );
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(false);
    if (event.dataTransfer?.files) {
      this.addFiles(event.dataTransfer.files);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.addFiles(input.files);
      input.value = '';
    }
  }

  private addFiles(fileList: FileList): void {
    const newFiles: ResumeUploadItem[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (!this.allowedTypes.includes(file.type)) {
        this.snackBar.open(`${file.name}: Unsupported file type. Use PDF, DOC or DOCX.`, 'Close', { duration: 4000 });
        continue;
      }
      // Check for duplicates
      if (this.files().some(f => f.file.name === file.name && f.file.size === file.size)) {
        this.snackBar.open(`${file.name}: Already added.`, 'Close', { duration: 3000 });
        continue;
      }
      newFiles.push({ file, status: UploadStatus.Pending, progress: 0 });
    }
    this.files.update(existing => [...existing, ...newFiles]);
  }

  removeFile(index: number): void {
    this.files.update(files => files.filter((_, i) => i !== index));
  }

  uploadAll(): void {
    if (!this.selectedJobId) {
      this.snackBar.open('Please select a job first.', 'Close', { duration: 3000 });
      return;
    }

    const pendingFiles = this.files().filter(f => f.status === UploadStatus.Pending || f.status === UploadStatus.Failed);
    pendingFiles.forEach(item => this.uploadFile(item));
  }

  retryUpload(item: ResumeUploadItem): void {
    if (!this.selectedJobId) return;
    this.uploadFile(item);
  }

  private uploadFile(item: ResumeUploadItem): void {
    item.status = UploadStatus.Uploading;
    item.progress = 0;
    this.files.update(f => [...f]); // Trigger reactivity

    this.resumeService.uploadResume(item.file, this.selectedJobId!).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          item.progress = Math.round((event.loaded / event.total) * 100);
          this.files.update(f => [...f]);
        } else if (event.type === HttpEventType.Response) {
          item.status = UploadStatus.Success;
          item.candidateId = event.body?.candidateId;
          this.files.update(f => [...f]);
        }
      },
      error: (err) => {
        item.status = UploadStatus.Failed;
        item.errorMessage = err.error?.message || 'Upload failed';
        this.files.update(f => [...f]);
      }
    });
  }

  get pendingCount(): number {
    return this.files().filter(f => f.status === UploadStatus.Pending).length;
  }

  get successCount(): number {
    return this.files().filter(f => f.status === UploadStatus.Success).length;
  }

  get failedCount(): number {
    return this.files().filter(f => f.status === UploadStatus.Failed).length;
  }
}
