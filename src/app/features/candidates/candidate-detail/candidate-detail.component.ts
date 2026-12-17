import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { CandidateService } from '../../../core/services/candidate.service';
import { AnalysisService } from '../../../core/services/analysis.service';
import { Candidate, CandidateTimeline, ResumeAnalysis } from '../../../core/models';

@Component({
  selector: 'app-candidate-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule, MatCardModule, MatButtonModule,
    MatIconModule, MatTabsModule, MatChipsModule, MatDividerModule,
    MatProgressBarModule
  ],
  templateUrl: './candidate-detail.component.html',
  styleUrl: './candidate-detail.component.scss'
})
export class CandidateDetailComponent implements OnInit {
  candidate = signal<Candidate | null>(null);
  analysis = signal<ResumeAnalysis | null>(null);
  timeline = signal<CandidateTimeline[]>([]);
  isLoading = signal(true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly candidateService: CandidateService,
    private readonly analysisService: AnalysisService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadCandidate(id);
    this.loadAnalysis(id);
    this.loadTimeline(id);
  }

  private loadCandidate(id: number): void {
    this.candidateService.getCandidate(id).subscribe({
      next: (c) => {
        this.candidate.set(c);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  private loadAnalysis(id: number): void {
    this.analysisService.getAnalysis(id).subscribe({
      next: (a) => this.analysis.set(a),
      error: () => {} // Analysis may not exist yet
    });
  }

  private loadTimeline(id: number): void {
    this.candidateService.getCandidateTimeline(id).subscribe({
      next: (t) => this.timeline.set(t)
    });
  }
}
