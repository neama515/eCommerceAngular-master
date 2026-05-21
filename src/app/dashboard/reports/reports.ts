import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

import { SalesReport } from '../../core/models';
import { ReportService } from '../../core/services/report.service';

@Component({
  selector: 'app-reports',
  imports: [CurrencyPipe, ReactiveFormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports {
  private readonly reportService = inject(ReportService);
  private readonly formBuilder = inject(FormBuilder);

  readonly report = signal<SalesReport | null>(null);
  readonly message = signal('');
  readonly filterForm = this.formBuilder.nonNullable.group({
    startDate: [''],
    endDate: [''],
  });
  readonly overall = computed(() => this.report()?.overallStats?.[0]);

  ngOnInit() {
    this.loadReport();
  }

  loadReport() {
    const { startDate, endDate } = this.filterForm.getRawValue();
    this.reportService.getSalesReport(startDate, endDate).subscribe({
      next: (response) => {
        this.report.set(response.data[0] || null);
        this.message.set('');
      },
      error: () => this.message.set('Could not load sales report.'),
    });
  }
}
