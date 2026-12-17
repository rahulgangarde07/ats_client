import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatChipInputEvent } from '@angular/material/chips';
import { JobService } from '../../../core/services/job.service';
import { WorkflowService } from '../../../core/services/workflow.service';
import { Department, EmploymentType, Workflow } from '../../../core/models';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule,
    MatSelectModule, MatChipsModule, MatSliderModule, MatSnackBarModule
  ],
  templateUrl: './job-form.component.html',
  styleUrl: './job-form.component.scss'
})
export class JobFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = signal(false);
  isLoading = signal(false);
  jobId: number | null = null;
  workflows = signal<Workflow[]>([]);

  readonly departments = Object.values(Department);
  readonly employmentTypes = Object.values(EmploymentType);
  readonly separatorKeyCodes = [ENTER, COMMA] as const;

  requiredSkills: string[] = [];
  preferredSkills: string[] = [];
  keywords: string[] = [];
  certifications: string[] = [];

  constructor(
    private readonly fb: FormBuilder,
    private readonly jobService: JobService,
    private readonly workflowService: WorkflowService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      department: ['', Validators.required],
      experience: ['', Validators.required],
      location: ['', Validators.required],
      employmentType: ['', Validators.required],
      description: ['', Validators.required],
      education: [''],
      minimumMatchScore: [70, [Validators.required, Validators.min(0), Validators.max(100)]],
      interviewWorkflowId: [null]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.jobId = Number(id);
      this.isEditMode.set(true);
      this.loadJob();
    }
    this.loadWorkflows();
  }

  private loadJob(): void {
    if (!this.jobId) return;
    this.isLoading.set(true);
    this.jobService.getJob(this.jobId).subscribe({
      next: (job) => {
        this.form.patchValue(job);
        this.requiredSkills = [...job.requiredSkills];
        this.preferredSkills = [...job.preferredSkills];
        this.keywords = [...job.keywords];
        this.certifications = [...job.certifications];
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  private loadWorkflows(): void {
    this.workflowService.getWorkflows().subscribe(wfs => this.workflows.set(wfs));
  }

  addSkill(event: MatChipInputEvent, type: 'required' | 'preferred' | 'keywords' | 'certifications'): void {
    const value = (event.value || '').trim();
    if (!value) return;

    switch (type) {
      case 'required': this.requiredSkills.push(value); break;
      case 'preferred': this.preferredSkills.push(value); break;
      case 'keywords': this.keywords.push(value); break;
      case 'certifications': this.certifications.push(value); break;
    }
    event.chipInput.clear();
  }

  removeSkill(skill: string, type: 'required' | 'preferred' | 'keywords' | 'certifications'): void {
    switch (type) {
      case 'required': this.requiredSkills = this.requiredSkills.filter(s => s !== skill); break;
      case 'preferred': this.preferredSkills = this.preferredSkills.filter(s => s !== skill); break;
      case 'keywords': this.keywords = this.keywords.filter(s => s !== skill); break;
      case 'certifications': this.certifications = this.certifications.filter(s => s !== skill); break;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const jobData = {
      ...this.form.value,
      requiredSkills: this.requiredSkills,
      preferredSkills: this.preferredSkills,
      keywords: this.keywords,
      certifications: this.certifications
    };

    this.isLoading.set(true);

    const request$ = this.isEditMode()
      ? this.jobService.updateJob(this.jobId!, jobData)
      : this.jobService.createJob(jobData);

    request$.subscribe({
      next: (job) => {
        this.isLoading.set(false);
        this.snackBar.open(
          this.isEditMode() ? 'Job updated successfully' : 'Job created successfully',
          'Close',
          { duration: 3000 }
        );
        this.router.navigate(['/jobs', job.id]);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
