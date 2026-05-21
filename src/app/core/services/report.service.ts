import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { SalesReportResponse } from '../models';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private readonly apiUrl = 'http://localhost:3000/api/v1/reports/sales';

  constructor(private readonly http: HttpClient) {}

  getSalesReport(startDate?: string, endDate?: string) {
    let params = new HttpParams();

    if (startDate) params = params.set('startDate', startDate);
    if (endDate) params = params.set('endDate', endDate);

    return this.http.get<SalesReportResponse>(this.apiUrl, { params });
  }
}
