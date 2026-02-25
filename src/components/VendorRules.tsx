import { useState } from 'react'
import { upsertVendorRule } from '../api/client'
import type { Category, VendorRule } from '../types'

const categories: Category[] = [
  'FOOD',
  'TRANSPORT',
  'SHOPPING',
  'UTILITIES',
  'ENTERTAINMENT',
  'HEALTH',
  'EDUCATION',
  'GROCERIES',
  'OTHER'
]

interface Props {
  rules: VendorRule[]
  onSuccess: () => void
}

export default function VendorRules({ rules, onSuccess }: Props) {
  const [vendorName, setVendorName] = useState('')
  const [category, setCategory] = useState<Category>('OTHER')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    await upsertVendorRule(vendorName, category)
    setVendorName('')
    setCategory('OTHER')
    onSuccess()
  }

  return (
    <section className="card">
      <h2>Vendor Rules</h2>
      <form className="grid-2" onSubmit={submit}>
        <input
          placeholder="Vendor (e.g. Swiggy)"
          value={vendorName}
          onChange={(e) => setVendorName(e.target.value)}
          required
        />
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit">Save Rule</button>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((rule) => (
              <tr key={rule.id}>
                <td>{rule.vendorName}</td>
                <td>{rule.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
