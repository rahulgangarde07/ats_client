import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatExpansionModule } from '@angular/material/expansion';
import { AnalysisService } from '../../../core/services/analysis.service';
import { JobService } from '../../../core/services/job.service';
import { ResumeAnalysis, AnalysisFilters, Job } from '../../../core/models';

@Component({
  selector: 'app-analysis-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, MatCardModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatProgressBarModule, MatFormFieldModule,
    MatSelectModule, MatInputModule, MatPaginatorModule, MatExpansionModule
  ],
  templateUrl: './analysis-list.component.html',
  styleUrl: './analysis-list.component.scss'
})
export class AnalysisListComponent implements OnInit {
  analyses = signal<ResumeAnalysis[]>([]);
  jobs = signal<Job[]>([]);
  total = signal(0);
  pageSize = 10;
  pageIndex = 0;
  selectedJobId: number | null = null;
  matchScoreMin: number | null = null;
  matchScoreMax: number | null = null;

  constructor(
    private readonly analysisService: AnalysisService,
    private readonly jobService: JobService
  ) {}

  ngOnInit(): void {
    this.loadJobs();
    this.loadAnalyses();
  }

  private loadJobs(): void {
    this.jobService.getJobs({ pageSize: 100 }).subscribe(r => this.jobs.set(r.jobs));
  }

  loadAnalyses(): void {
    const filters: AnalysisFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.selectedJobId && { jobId: this.selectedJobId }),
      ...(this.matchScoreMin !== null && { matchScoreMin: this.matchScoreMin }),
      ...(this.matchScoreMax !== null && { matchScoreMax: this.matchScoreMax })
    };
    this.analysisService.getAnalyses(filters).subscribe(response => {
      this.analyses.set(response.analyses);
      this.total.set(response.total);
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadAnalyses();
  }

  applyFilters(): void {
    this.pageIndex = 0;
    this.loadAnalyses();
  }

  getScoreColor(score: number): string {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  }
}
