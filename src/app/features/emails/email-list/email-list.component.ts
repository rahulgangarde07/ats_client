import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmailService } from '../../../core/services/email.service';
import { EmailDraft, EmailStatus, EmailType, EmailFilters } from '../../../core/models';
import { EmailPreviewDialogComponent } from '../email-preview-dialog/email-preview-dialog.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-email-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule,
    MatTableModule, MatPaginatorModule, MatChipsModule, MatFormFieldModule,
    MatSelectModule, MatDialogModule, MatSnackBarModule
  ],
  templateUrl: './email-list.component.html',
  styleUrl: './email-list.component.scss'
})
export class EmailListComponent implements OnInit {
  displayedColumns = ['candidate', 'type', 'subject', 'status', 'createdAt', 'actions'];
  emails = signal<EmailDraft[]>([]);
  total = signal(0);
  pageSize = 10;
  pageIndex = 0;
  typeFilter: EmailType | '' = '';
  statusFilter: EmailStatus | '' = '';
  readonly EmailStatus = EmailStatus;
  readonly EmailType = EmailType;

  constructor(
    private readonly emailService: EmailService,
    private readonly dialog: MatDialog,
    private readonly snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEmails();
  }

  loadEmails(): void {
    const filters: EmailFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.typeFilter && { type: this.typeFilter }),
      ...(this.statusFilter && { status: this.statusFilter })
    };
    this.emailService.getEmails(filters).subscribe(response => {
      this.emails.set(response.emails);
      this.total.set(response.total);
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadEmails();
  }

  applyFilters(): void {
    this.pageIndex = 0;
    this.loadEmails();
  }

  previewEmail(email: EmailDraft): void {
    this.dialog.open(EmailPreviewDialogComponent, {
      width: '600px',
      data: email
    });
  }

  approveEmail(email: EmailDraft): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Approve Email', message: `Approve and send this email to ${email.candidateName}?` }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.emailService.approveEmail(email.id).subscribe(() => {
          this.snackBar.open('Email approved', 'Close', { duration: 3000 });
          this.loadEmails();
        });
      }
    });
  }

  sendEmail(email: EmailDraft): void {
    this.emailService.sendEmail(email.id).subscribe(() => {
      this.snackBar.open('Email sent successfully', 'Close', { duration: 3000 });
      this.loadEmails();
    });
  }

  getStatusColor(status: EmailStatus): string {
    switch (status) {
      case EmailStatus.Draft: return '';
      case EmailStatus.Approved: return 'primary';
      case EmailStatus.Sent: return 'accent';
      case EmailStatus.Failed: return 'warn';
      default: return '';
    }
  }
}
