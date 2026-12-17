import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { AuditService } from '../../core/services/audit.service';
import { AuditEntry, AuditFilters } from '../../core/models';

@Component({
  selector: 'app-audit',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule,
    MatTableModule, MatPaginatorModule, MatFormFieldModule, MatSelectModule, MatInputModule
  ],
  templateUrl: './audit.component.html',
  styleUrl: './audit.component.scss'
})
export class AuditComponent implements OnInit {
  displayedColumns = ['user', 'action', 'entity', 'description', 'timestamp'];
  entries = signal<AuditEntry[]>([]);
  total = signal(0);
  pageSize = 25;
  pageIndex = 0;
  entityTypeFilter = '';

  constructor(private readonly auditService: AuditService) {}

  ngOnInit(): void {
    this.loadAudit();
  }

  loadAudit(): void {
    const filters: AuditFilters = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      ...(this.entityTypeFilter && { entityType: this.entityTypeFilter })
    };
    this.auditService.getAuditLog(filters).subscribe(response => {
      this.entries.set(response.entries);
      this.total.set(response.total);
    });
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadAudit();
  }

  applyFilters(): void {
    this.pageIndex = 0;
    this.loadAudit();
  }
}
