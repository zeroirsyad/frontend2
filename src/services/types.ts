// Dashboard Types
export interface DashboardStats {
  total: number;
  pending: number;
  completed: number;
}

export interface Transaction {
  _id: string;
  orderId: string;
  denomination: string;
  quantity: number;
  totalAmount: number;
  locationId: {
    branchName: string;
    address: string;
  };
  status: "Menunggu" | "Selesai" | "Dibatalkan";
  createdAt: string;
  updatedAt: string;
}

export interface TransactionHistoryResponse {
  data: Transaction[];
  total?: number;
  page?: number;
}

export interface ExchangeRate {
  pair: string;
  value: number;
}

export interface RatesResponse {
  rates: ExchangeRate[];
}
