import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { InterviewService } from '../../../core/services/interview.service';
import { InterviewRound, InterviewType } from '../../../core/models';

@Component({
  selector: 'app-interview-schedule',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
    MatIconModule, MatDatepickerModule, MatNativeDateModule, MatSnackBarModule
  ],
  templateUrl: './interview-schedule.component.html',
  styleUrl: './interview-schedule.component.scss'
})
export class InterviewScheduleComponent {
  form: FormGroup;
  isLoading = signal(false);
  readonly InterviewRound = InterviewRound;
  readonly InterviewType = InterviewType;

  constructor(
    private readonly fb: FormBuilder,
    private readonly interviewService: InterviewService,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      candidateId: ['', Validators.required],
      jobId: ['', Validators.required],
      round: ['', Validators.required],
      interviewerId: ['', Validators.required],
      date: ['', Validators.required],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      interviewType: ['', Validators.required],
      meetingLink: [''],
      notes: ['']
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const formValue = this.form.value;
    const request = {
      ...formValue,
      candidateId: Number(formValue.candidateId),
      jobId: Number(formValue.jobId),
      interviewerId: Number(formValue.interviewerId),
      date: new Date(formValue.date).toISOString().split('T')[0]
    };

    this.interviewService.scheduleInterview(request).subscribe({
      next: (interview) => {
        this.isLoading.set(false);
        this.snackBar.open('Interview scheduled successfully', 'Close', { duration: 3000 });
        this.router.navigate(['/interviews', interview.id]);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
