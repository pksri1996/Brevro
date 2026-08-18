import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'

function formatDate(value) {
  if (!value) return '—'
  try {
    const date = value.toDate ? value.toDate() : new Date(value)
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return '—'
  }
}

function Enquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const load = async () => {
      setLoading(true)
      setError('')

      try {
        const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'))
        const snapshot = await getDocs(q)
        if (!active) return

        setEnquiries(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        )
      } catch (err) {
        console.error(err)
        if (!active) return
        setError(
          'Unable to load enquiries. Confirm Firebase credentials and that the enquiries collection exists.'
        )
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="pvt-page">
      <div className="container">
        <div className="pvt-header">
          <div>
            <p className="section-label">Private</p>
            <h1>Enquiries</h1>
            <p>All submissions from the Get in Touch form.</p>
          </div>
          <Link to="/" className="btn btn--gold btn--sm">
            ← Back to Site
          </Link>
        </div>

        <div className="pvt-table-wrap">
          {loading ? <p className="pvt-loading">Loading enquiries…</p> : null}
          {!loading && error ? <p className="pvt-error">{error}</p> : null}
          {!loading && !error && enquiries.length === 0 ? (
            <p className="pvt-empty">No enquiries yet.</p>
          ) : null}
          {!loading && !error && enquiries.length > 0 ? (
            <table className="pvt-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Business</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr key={item.id}>
                    <td>{formatDate(item.createdAt)}</td>
                    <td>{item.name || '—'}</td>
                    <td>{item.businessName || '—'}</td>
                    <td>{item.email || '—'}</td>
                    <td>{item.phone || '—'}</td>
                    <td className="pvt-message">{item.message || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default Enquiries
