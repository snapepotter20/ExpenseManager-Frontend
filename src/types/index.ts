export type Category =
  | 'FOOD'
  | 'TRANSPORT'
  | 'SHOPPING'
  | 'UTILITIES'
  | 'ENTERTAINMENT'
  | 'HEALTH'
  | 'EDUCATION'
  | 'GROCERIES'
  | 'OTHER'

export interface Expense {
  id: number
  date: string
  amount: number
  vendorName: string
  description: string
  category: Category
  anomaly: boolean
}

export interface CategoryTotal {
  category: Category
  total: number
}

export interface VendorTotal {
  vendorName: string
  total: number
}

export interface DashboardData {
  monthlyCategoryTotals: CategoryTotal[]
  topVendors: VendorTotal[]
  anomalyCount: number
  anomalies: Expense[]
}

export interface VendorRule {
  id: number
  vendorName: string
  category: Category
}
