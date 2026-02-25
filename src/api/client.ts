import type { DashboardData, Expense, VendorRule, Category } from '../types'

const API_BASE = 'http://localhost:8080/api'

interface ExpensePayload {
  date: string
  amount: number
  vendorName: string
  description: string
}

export async function getExpenses(): Promise<Expense[]> {
  const res = await fetch(`${API_BASE}/expenses`)
  if (!res.ok) throw new Error('Failed to fetch expenses')
  return res.json()
}

export async function createExpense(payload: ExpensePayload): Promise<Expense> {
  const res = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Failed to create expense')
  return res.json()
}

export async function uploadCsv(file: File): Promise<void> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${API_BASE}/expenses/upload`, {
    method: 'POST',
    body: formData
  })

  if (!res.ok) throw new Error('Failed to upload CSV')
}

export async function getDashboard(month: string): Promise<DashboardData> {
  const res = await fetch(`${API_BASE}/expenses/dashboard?month=${month}`)
  if (!res.ok) throw new Error('Failed to fetch dashboard')
  return res.json()
}

export async function getVendorRules(): Promise<VendorRule[]> {
  const res = await fetch(`${API_BASE}/vendor-rules`)
  if (!res.ok) throw new Error('Failed to fetch vendor rules')
  return res.json()
}

export async function upsertVendorRule(vendorName: string, category: Category): Promise<VendorRule> {
  const res = await fetch(`${API_BASE}/vendor-rules`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vendorName, category })
  })

  if (!res.ok) throw new Error('Failed to save vendor rule')
  return res.json()
}
