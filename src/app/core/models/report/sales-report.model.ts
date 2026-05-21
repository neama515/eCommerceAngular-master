export interface SalesReportOverallStats {
  totalSalesAmout: number;
  totalQuantitySold: number;
  totalOfPurchases: number;
}

export interface SalesReportProduct {
  _id: string;
  name: string;
  imgURL?: string;
  revenue: number;
  quantity: number;
}

export interface SalesReportClient {
  _id: string;
  name: string;
  email?: string;
  totalSpent: number;
  totalPurchases: number;
  totalQuantity: number;
}

export interface MonthlySales {
  _id: {
    year: number;
    month: number;
  };
  totalRevenue: number;
  totalQuantity: number;
}

export interface SalesReport {
  overallStats: SalesReportOverallStats[];
  topProducts: SalesReportProduct[];
  topClients: SalesReportClient[];
  monthlySales: MonthlySales[];
}
