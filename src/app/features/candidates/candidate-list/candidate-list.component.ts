import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { SelectionModel } from '@angular/cdk/collections';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CandidateService } from '../../../core/services/candidate.service';
import { Candidate, CandidateStage, CandidateStatus, CandidateFilters } from '../../../core/models';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-candidate-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, MatCardModule, MatButtonModule,
    MatIconModule, MatTableModule, MatCheckboxModule, MatPaginatorModule,
    MatChipsModule, MatMenuModule, MatFormFieldModule, MatSelectModule,
    MatInputModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './candidate-list.component.html',
  styleUrl: './candidate-list.component.scss'
})
export class CandidateListComponent implements OnInit {
  displayedColumns = ['select', 'name', 'job', 'experience', 'matchScore', 'skills', 'stage', 'status', 'appliedDate', 'actions'];
  candidates = signal<Candidate[]>([]);
  total = signal(0);
  selection = new SelectionModel<Candidate>(true, []);

  pageSize = 10;
  pageIndex = 0;

  // Filters
  matchScoreMin: number | null = null;
  matchScoreMax: number | null = null;
  stageFilter: CandidateStage | '' = '';
  statusFilter: CandidateStatus | '' = '';
  searchTerm = '';

  readonly CandidateStage = CandidateStage;
  readonly CandidateStatus = CandidateStatus;

  constructor(
    private readonly candidateService: CandidateService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Read query params for filters from dashboard clicks
    this.route.queryParams.subscribe(params => {
      if (params['matchScoreMin']) this.matchScoreMin = Number(params['matchScoreMin']);
      if (params['matchScoreMax']) this.matchScoreMax = Number(params['matchScoreMax']);
      if (params['stage']) this.stageFilter = params['stage'] as CandidateStage;
      this.loadCandidates();
    });
  }

  loadCandidates(): void {
    const filters: CandidateFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.matchScoreMin !== null && { matchScoreMin: this.matchScoreMin }),
      ...(this.matchScoreMax !== null && { matchScoreMax: this.matchScoreMax }),
      ...(this.stageFilter && { stage: this.stageFilter }),
      ...(this.statusFilter && { status: this.statusFilter }),
      ...(this.searchTerm && { search: this.searchTerm })
    };

    this.candidateService.getCandidates(filters).subscribe(response => {
      this.candidates.set(response.candidates);
      this.total.set(response.total);
      this.selection.clear();
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadCandidates();
  }

  applyFilters(): void {
    this.pageIndex = 0;
    this.loadCandidates();
  }

  setMatchRange(min: number, max: number): void {
    this.matchScoreMin = min;
    this.matchScoreMax = max;
    this.applyFilters();
  }

  clearFilters(): void {
    this.matchScoreMin = null;
    this.matchScoreMax = null;
    this.stageFilter = '';
    this.statusFilter = '';
    this.searchTerm = '';
    this.applyFilters();
  }

  isAllSelected(): boolean {
    return this.selection.selected.length === this.candidates().length;
  }

  toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.candidates());
    }
  }

  bulkShortlist(): void {
    this.confirmAndAct('Shortlist', 'shortlist');
  }

  bulkReject(): void {
    this.confirmAndAct('Reject', 'reject');
  }

  private confirmAndAct(action: string, actionType: 'shortlist' | 'reject' | 'schedule_interview' | 'move_next_stage' | 'send_email'): void {
    const count = this.selection.selected.length;
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `${action} Candidates`,
        message: `Are you sure you want to ${action.toLowerCase()} ${count} selected candidate(s)?`
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        const ids = this.selection.selected.map(c => c.id);
        this.candidateService.bulkAction({ candidateIds: ids, action: actionType }).subscribe({
          next: () => {
            this.snackBar.open(`${count} candidate(s) ${action.toLowerCase()}ed successfully`, 'Close', { duration: 3000 });
            this.loadCandidates();
          }
        });
      }
    });
  }

  getMatchColor(score: number): string {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    if (score >= 40) return '#ff5722';
    return '#f44336';
  }
}
