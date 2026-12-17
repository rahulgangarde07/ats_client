import { Component, Inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmailDraft } from '../../../core/models';
import { EmailService } from '../../../core/services/email.service';

@Component({
  selector: 'app-email-preview-dialog',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatDialogModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSnackBarModule
  ],
  template: `
    <h2 mat-dialog-title>Email Preview</h2>
    <mat-dialog-content>
      <p><strong>To:</strong> {{ data.candidateEmail }}</p>
      <p><strong>Type:</strong> {{ data.type }}</p>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Subject</mat-label>
        <input matInput [(ngModel)]="subject" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Body</mat-label>
        <textarea matInput [(ngModel)]="body" rows="12"></textarea>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button [mat-dialog-close]="false">Close</button>
      @if (isEditing()) {
        <button mat-raised-button color="primary" (click)="saveChanges()">Save Changes</button>
      } @else {
        <button mat-button (click)="isEditing.set(true)">Edit</button>
      }
    </mat-dialog-actions>
  `,
  styles: [`.full-width { width: 100%; }`]
})
export class EmailPreviewDialogComponent {
  subject: string;
  body: string;
  isEditing = signal(false);

  constructor(
    public dialogRef: MatDialogRef<EmailPreviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmailDraft,
    private readonly emailService: EmailService,
    private readonly snackBar: MatSnackBar
  ) {
    this.subject = data.subject;
    this.body = data.body;
  }

  saveChanges(): void {
    this.emailService.updateEmail(this.data.id, {
      subject: this.subject,
      body: this.body
    }).subscribe(() => {
      this.snackBar.open('Email draft updated', 'Close', { duration: 3000 });
      this.dialogRef.close(true);
    });
  }
}
