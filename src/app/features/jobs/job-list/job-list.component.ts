import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../../core/services/job.service';
import { Job, JobStatus, JobFilters } from '../../../core/models';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule,
    MatTableModule, MatPaginatorModule, MatChipsModule, MatMenuModule,
    MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule
  ],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.scss'
})
export class JobListComponent implements OnInit {
  displayedColumns = ['title', 'department', 'location', 'status', 'candidates', 'createdAt', 'actions'];
  jobs = signal<Job[]>([]);
  total = signal(0);
  pageSize = 10;
  pageIndex = 0;
  searchTerm = '';
  statusFilter: JobStatus | '' = '';
  readonly JobStatus = JobStatus;

  constructor(private readonly jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    const filters: JobFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.searchTerm && { search: this.searchTerm }),
      ...(this.statusFilter && { status: this.statusFilter })
    };

    this.jobService.getJobs(filters).subscribe(response => {
      this.jobs.set(response.jobs);
      this.total.set(response.total);
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadJobs();
  }

  onSearch(): void {
    this.pageIndex = 0;
    this.loadJobs();
  }

  onStatusFilter(status: JobStatus | ''): void {
    this.statusFilter = status;
    this.pageIndex = 0;
    this.loadJobs();
  }

  closeJob(job: Job): void {
    this.jobService.closeJob(job.id).subscribe(() => {
      this.loadJobs();
    });
  }

  getStatusColor(status: JobStatus): string {
    switch (status) {
      case JobStatus.Open: return 'primary';
      case JobStatus.Closed: return 'warn';
      case JobStatus.OnHold: return 'accent';
      default: return '';
    }
  }
}
