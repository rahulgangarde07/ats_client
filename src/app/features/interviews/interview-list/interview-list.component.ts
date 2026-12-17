import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview, InterviewRound, InterviewStatus, InterviewFilters } from '../../../core/models';

@Component({
  selector: 'app-interview-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, MatCardModule, MatButtonModule,
    MatIconModule, MatTableModule, MatPaginatorModule, MatChipsModule,
    MatMenuModule, MatFormFieldModule, MatSelectModule
  ],
  templateUrl: './interview-list.component.html',
  styleUrl: './interview-list.component.scss'
})
export class InterviewListComponent implements OnInit {
  displayedColumns = ['candidate', 'job', 'round', 'interviewer', 'date', 'time', 'type', 'status', 'actions'];
  interviews = signal<Interview[]>([]);
  total = signal(0);
  pageSize = 10;
  pageIndex = 0;
  roundFilter: InterviewRound | '' = '';
  statusFilter: InterviewStatus | '' = '';
  readonly InterviewRound = InterviewRound;
  readonly InterviewStatus = InterviewStatus;

  constructor(private readonly interviewService: InterviewService) {}

  ngOnInit(): void {
    this.loadInterviews();
  }

  loadInterviews(): void {
    const filters: InterviewFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.roundFilter && { round: this.roundFilter }),
      ...(this.statusFilter && { status: this.statusFilter })
    };
    this.interviewService.getInterviews(filters).subscribe(response => {
      this.interviews.set(response.interviews);
      this.total.set(response.total);
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadInterviews();
  }

  applyFilters(): void {
    this.pageIndex = 0;
    this.loadInterviews();
  }

  getStatusColor(status: InterviewStatus): string {
    switch (status) {
      case InterviewStatus.Scheduled: return 'primary';
      case InterviewStatus.Completed: return 'accent';
      case InterviewStatus.Cancelled: return 'warn';
      default: return '';
    }
  }
}
