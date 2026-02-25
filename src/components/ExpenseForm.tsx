import { useState } from 'react'
import { createExpense } from '../api/client'

interface Props {
  onSuccess: () => void
}

export default function ExpenseForm({ onSuccess }: Props) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [amount, setAmount] = useState('')
  const [vendorName, setVendorName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createExpense({
        date,
        amount: Number(amount),
        vendorName,
        description
      })
      setAmount('')
      setVendorName('')
      setDescription('')
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>Add Expense</h2>
      <div className="grid-2">
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Amount
          <input type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        </label>
      </div>

      <label>
        Vendor Name
        <input value={vendorName} onChange={(e) => setVendorName(e.target.value)} required />
      </label>

      <label>
        Description
        <input value={description} onChange={(e) => setDescription(e.target.value)} required />
      </label>

      <button disabled={loading} type="submit">{loading ? 'Saving...' : 'Save Expense'}</button>
    </form>
  )
}
