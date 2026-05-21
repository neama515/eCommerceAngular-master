import { SalesReport } from './sales-report.model';

export interface SalesReportResponse {
  message: string;
  data: SalesReport[];
}
