import { useEffect, useMemo, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import CsvUploader from './components/CsvUploader'
import VendorRules from './components/VendorRules'
import Dashboard from './components/Dashboard'
import ExpensesTable from './components/ExpensesTable'
import { getDashboard, getExpenses, getVendorRules } from './api/client'
import type { DashboardData, Expense, VendorRule } from './types'

type ViewKey = 'dashboard' | 'add' | 'upload' | 'rules' | 'expenses'

interface NavItem {
  key: ViewKey
  label: string
}

const navItems: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard Summary' },
  { key: 'add', label: 'Add Expense' },
  { key: 'upload', label: 'Upload CSV' },
  { key: 'rules', label: 'Vendor Rules' },
  { key: 'expenses', label: 'All Expenses' }
]

function currentMonth(): string {
  const d = new Date()
  const month = `${d.getMonth() + 1}`.padStart(2, '0')
  return `${d.getFullYear()}-${month}`
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [rules, setRules] = useState<VendorRule[]>([])
  const [month, setMonth] = useState(currentMonth())
  const [loading, setLoading] = useState(false)
  const [activeView, setActiveView] = useState<ViewKey>('dashboard')

  const refresh = async () => {
    setLoading(true)
    try {
      const [expenseData, dashboardData, ruleData] = await Promise.all([
        getExpenses(),
        getDashboard(month),
        getVendorRules()
      ])
      setExpenses(expenseData)
      setDashboard(dashboardData)
      setRules(ruleData)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [month])

  const anomalyCount = useMemo(() => expenses.filter((e) => e.anomaly).length, [expenses])

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard dashboard={dashboard} />
      case 'add':
        return <ExpenseForm onSuccess={refresh} />
      case 'upload':
        return <CsvUploader onSuccess={refresh} />
      case 'rules':
        return <VendorRules rules={rules} onSuccess={refresh} />
      case 'expenses':
        return <ExpensesTable expenses={expenses} />
      default:
        return null
    }
  }

  return (
    <main className="container">
      <section className="dashboard-layout">
        <aside className="sidebar card">
          <p className="eyebrow">Finance Console</p>
          <h1>Expense Manager</h1>
          <p className="muted">Select a feature to work with your expense data.</p>

          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <button
                key={item.key}
                className={`nav-item ${activeView === item.key ? 'active' : ''}`}
                onClick={() => setActiveView(item.key)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <strong>{anomalyCount}</strong>
            <span>Flagged anomalies</span>
          </div>
        </aside>

        <section className="main-panel">
          <section className="toolbar card">
            <label>
              Dashboard Month
              <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
            </label>
            <button onClick={refresh} disabled={loading}>{loading ? 'Refreshing...' : 'Refresh Data'}</button>
            <div className="pill">Anomalies in all expenses: {anomalyCount}</div>
          </section>

          {renderActiveView()}
        </section>
      </section>
    </main>
  )
}
