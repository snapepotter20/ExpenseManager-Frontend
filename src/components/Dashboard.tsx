import type { DashboardData } from '../types'

interface Props {
  dashboard: DashboardData | null
}

export default function Dashboard({ dashboard }: Props) {
  if (!dashboard) return null

  return (
    <section className="card">
      <h2>Dashboard</h2>
      <div className="stats">
        <div>
          <strong>{dashboard.monthlyCategoryTotals.length}</strong>
          <span>Categories</span>
        </div>
        <div>
          <strong>{dashboard.topVendors.length}</strong>
          <span>Top Vendors</span>
        </div>
        <div>
          <strong>{dashboard.anomalyCount}</strong>
          <span>Anomalies</span>
        </div>
      </div>

      <div className="grid-2">
        <div>
          <h3>Monthly Totals by Category</h3>
          <ul>
            {dashboard.monthlyCategoryTotals.map((row) => (
              <li key={row.category}>
                <span>{row.category}</span>
                <span>{Number(row.total).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Top 5 Vendors</h3>
          <ul>
            {dashboard.topVendors.map((row) => (
              <li key={row.vendorName}>
                <span>{row.vendorName}</span>
                <span>{Number(row.total).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3>Anomalies</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {dashboard.anomalies.map((expense) => (
              <tr key={expense.id} className="anomaly-row">
                <td>{expense.date}</td>
                <td>{expense.vendorName}</td>
                <td>{expense.category}</td>
                <td>{Number(expense.amount).toFixed(2)}</td>
                <td>{expense.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
