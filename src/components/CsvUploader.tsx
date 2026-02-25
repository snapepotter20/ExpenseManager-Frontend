import { useState } from 'react'
import { uploadCsv } from '../api/client'

interface Props {
  onSuccess: () => void
}

export default function CsvUploader({ onSuccess }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!file) return

    setLoading(true)
    try {
      await uploadCsv(file)
      setFile(null)
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>Upload CSV</h2>
      <p className="muted">Expected columns: date, amount, vendorName, description</p>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        required
      />
      <button type="submit" disabled={!file || loading}>{loading ? 'Uploading...' : 'Upload File'}</button>
    </form>
  )
}
