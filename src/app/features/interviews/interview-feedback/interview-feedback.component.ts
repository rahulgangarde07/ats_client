import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FeedbackService } from '../../../core/services/feedback.service';
import { InterviewService } from '../../../core/services/interview.service';
import { Recommendation, FeedbackResponse, Interview } from '../../../core/models';

@Component({
  selector: 'app-interview-feedback',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
    MatIconModule, MatSliderModule, MatSnackBarModule
  ],
  templateUrl: './interview-feedback.component.html',
  styleUrl: './interview-feedback.component.scss'
})
export class InterviewFeedbackComponent implements OnInit {
  form: FormGroup;
  isLoading = signal(false);
  submitted = signal(false);
  feedbackResult = signal<FeedbackResponse | null>(null);
  interview = signal<Interview | null>(null);
  interviewId = 0;
  readonly Recommendation = Recommendation;

  constructor(
    private readonly fb: FormBuilder,
    private readonly feedbackService: FeedbackService,
    private readonly interviewService: InterviewService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      technicalSkills: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      problemSolving: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      communication: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      codingSkills: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      domainKnowledge: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      overallScore: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      strengths: ['', Validators.required],
      weaknesses: ['', Validators.required],
      recommendation: ['', Validators.required],
      additionalComments: ['']
    });
  }

  ngOnInit(): void {
    this.interviewId = Number(this.route.snapshot.paramMap.get('id'));
    this.interviewService.getInterview(this.interviewId).subscribe(i => this.interview.set(i));
  }

  get calculatedScore(): number {
    const v = this.form.value;
    return Math.round(
      (v.technicalSkills + v.problemSolving + v.communication + v.codingSkills + v.domainKnowledge) / 5
    );
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const request = {
      ...this.form.value,
      interviewId: this.interviewId,
      candidateId: this.interview()?.candidateId || 0,
      overallScore: this.calculatedScore
    };

    this.feedbackService.submitFeedback(request).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        this.submitted.set(true);
        this.feedbackResult.set(response);
        this.snackBar.open('Feedback submitted successfully', 'Close', { duration: 3000 });
      },
      error: () => this.isLoading.set(false)
    });
  }
}
