import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardData, DashboardSummary, MatchDistribution, PipelineStage } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  summary = signal<DashboardSummary | null>(null);
  matchDistribution = signal<MatchDistribution[]>([]);
  interviewPipeline = signal<PipelineStage[]>([]);
  isLoading = signal(true);

  readonly summaryCards: { key: keyof DashboardSummary; label: string; icon: string; color: string }[] = [
    { key: 'totalJobs', label: 'Total Jobs', icon: 'work', color: '#3f51b5' },
    { key: 'totalResumes', label: 'Total Resumes', icon: 'description', color: '#009688' },
    { key: 'candidatesAnalyzed', label: 'Analyzed', icon: 'analytics', color: '#ff9800' },
    { key: 'shortlistedCandidates', label: 'Shortlisted', icon: 'thumb_up', color: '#4caf50' },
    { key: 'interviewsScheduled', label: 'Interviews', icon: 'event', color: '#2196f3' },
    { key: 'candidatesInTechnicalRound', label: 'Technical Round', icon: 'code', color: '#9c27b0' },
    { key: 'candidatesInManagerRound', label: 'Manager Round', icon: 'supervisor_account', color: '#e91e63' },
    { key: 'selectedCandidates', label: 'Selected', icon: 'check_circle', color: '#4caf50' },
    { key: 'rejectedCandidates', label: 'Rejected', icon: 'cancel', color: '#f44336' }
  ];

  constructor(
    private readonly dashboardService: DashboardService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    this.dashboardService.getDashboardData().subscribe({
      next: (data: DashboardData) => {
        this.summary.set(data.summary);
        this.matchDistribution.set(data.matchDistribution);
        this.interviewPipeline.set(data.interviewPipeline);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  getSummaryValue(key: keyof DashboardSummary): number {
    return this.summary()?.[key] ?? 0;
  }

  onMatchDistributionClick(range: string): void {
    const [min, max] = range.replace('%', '').split('–').map(Number);
    this.router.navigate(['/candidates'], {
      queryParams: { matchScoreMin: min, matchScoreMax: max }
    });
  }

  onPipelineStageClick(stage: string): void {
    this.router.navigate(['/candidates'], {
      queryParams: { stage: stage.toLowerCase().replace(/\s+/g, '_') }
    });
  }

  getDistributionBarWidth(item: MatchDistribution): string {
    const max = Math.max(...this.matchDistribution().map(d => d.count), 1);
    return `${(item.count / max) * 100}%`;
  }

  getDistributionColor(range: string): string {
    if (range.includes('81') || range.includes('100')) return '#4caf50';
    if (range.includes('61') || range.includes('80')) return '#2196f3';
    if (range.includes('41') || range.includes('60')) return '#ff9800';
    return '#f44336';
  }

  getPipelineColor(index: number): string {
    const colors = ['#3f51b5', '#2196f3', '#4caf50', '#9c27b0', '#e91e63', '#ff9800', '#4caf50', '#f44336'];
    return colors[index % colors.length];
  }
}
