import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview, InterviewQuestion } from '../../../core/models';

@Component({
  selector: 'app-interview-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule, MatCardModule, MatButtonModule,
    MatIconModule, MatChipsModule, MatDividerModule
  ],
  templateUrl: './interview-detail.component.html',
  styleUrl: './interview-detail.component.scss'
})
export class InterviewDetailComponent implements OnInit {
  interview = signal<Interview | null>(null);
  questions = signal<InterviewQuestion[]>([]);
  isLoading = signal(true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly interviewService: InterviewService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.interviewService.getInterview(id).subscribe({
      next: (i) => {
        this.interview.set(i);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
    this.interviewService.getQuestions(id).subscribe({
      next: (response) => this.questions.set(response.questions)
    });
  }

  generateQuestions(): void {
    const id = this.interview()?.id;
    if (!id) return;
    this.interviewService.generateQuestions(id).subscribe({
      next: (response) => this.questions.set(response.questions)
    });
  }

  markAsAsked(q: InterviewQuestion): void {
    const id = this.interview()?.id;
    if (!id) return;
    this.interviewService.updateQuestion(id, q.id, { isAsked: true }).subscribe({
      next: () => {
        this.questions.update(qs => qs.map(item => item.id === q.id ? { ...item, isAsked: true } : item));
      }
    });
  }
}
