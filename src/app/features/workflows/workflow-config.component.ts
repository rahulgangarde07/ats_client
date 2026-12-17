import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { WorkflowService } from '../../core/services/workflow.service';
import { Workflow } from '../../core/models';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-workflow-config',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule,
    MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatExpansionModule, MatDividerModule, MatSnackBarModule, MatDialogModule
  ],
  templateUrl: './workflow-config.component.html',
  styleUrl: './workflow-config.component.scss'
})
export class WorkflowConfigComponent implements OnInit {
  workflows = signal<Workflow[]>([]);
  showForm = signal(false);
  editingId = signal<number | null>(null);
  isLoading = signal(false);
  form: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly workflowService: WorkflowService,
    private readonly snackBar: MatSnackBar,
    private readonly dialog: MatDialog
  ) {
    this.form = this.createForm();
  }

  ngOnInit(): void {
    this.loadWorkflows();
  }

  private loadWorkflows(): void {
    this.workflowService.getWorkflows().subscribe(wfs => this.workflows.set(wfs));
  }

  private createForm(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      description: [''],
      rules: this.fb.array([])
    });
  }

  get rulesArray(): FormArray {
    return this.form.get('rules') as FormArray;
  }

  addRule(): void {
    this.rulesArray.push(this.fb.group({
      round: ['', Validators.required],
      minScore: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      maxScore: [100, [Validators.required, Validators.min(0), Validators.max(100)]],
      nextAction: ['', Validators.required],
      nextRound: [''],
      order: [this.rulesArray.length]
    }));
  }

  removeRule(index: number): void {
    this.rulesArray.removeAt(index);
  }

  openCreateForm(): void {
    this.form = this.createForm();
    this.editingId.set(null);
    this.showForm.set(true);
  }

  editWorkflow(wf: Workflow): void {
    this.form = this.createForm();
    this.form.patchValue({ name: wf.name, description: wf.description });
    wf.rules.forEach(rule => {
      this.rulesArray.push(this.fb.group({
        round: [rule.round, Validators.required],
        minScore: [rule.minScore, [Validators.required, Validators.min(0), Validators.max(100)]],
        maxScore: [rule.maxScore, [Validators.required, Validators.min(0), Validators.max(100)]],
        nextAction: [rule.nextAction, Validators.required],
        nextRound: [rule.nextRound || ''],
        order: [rule.order]
      }));
    });
    this.editingId.set(wf.id);
    this.showForm.set(true);
  }

  deleteWorkflow(wf: Workflow): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Workflow', message: `Are you sure you want to delete "${wf.name}"?` }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.workflowService.deleteWorkflow(wf.id).subscribe(() => {
          this.snackBar.open('Workflow deleted', 'Close', { duration: 3000 });
          this.loadWorkflows();
        });
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading.set(true);
    const data = this.form.value;
    const request$ = this.editingId()
      ? this.workflowService.updateWorkflow(this.editingId()!, data)
      : this.workflowService.createWorkflow(data);

    request$.subscribe({
      next: () => {
        this.isLoading.set(false);
        this.showForm.set(false);
        this.snackBar.open(this.editingId() ? 'Workflow updated' : 'Workflow created', 'Close', { duration: 3000 });
        this.loadWorkflows();
      },
      error: () => this.isLoading.set(false)
    });
  }

  cancelForm(): void {
    this.showForm.set(false);
  }
}
