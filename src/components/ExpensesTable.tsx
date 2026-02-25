import type { Expense } from '../types'

interface Props {
  expenses: Expense[]
}

export default function ExpensesTable({ expenses }: Props) {
  return (
    <section className="card">
      <h2>All Expenses</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Vendor</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className={expense.anomaly ? 'anomaly-row' : ''}>
                <td>{expense.date}</td>
                <td>{expense.vendorName}</td>
                <td>{expense.category}</td>
                <td>{Number(expense.amount).toFixed(2)}</td>
                <td>{expense.description}</td>
                <td>{expense.anomaly ? 'Anomaly' : 'Normal'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
