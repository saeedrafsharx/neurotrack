import { useState, useEffect } from 'react'
import axios from 'axios'
import PaperForm from './PaperForm'

const API = 'http://localhost:8000'

const STATUS_COLORS = {
  unread: '#888',
  reading: '#f6a740',
  done: '#4caf7d',
}

function App() {
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get(`${API}/papers`)
      .then(res => {
        setPapers(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  const handlePaperAdded = (newPaper) => {
    setPapers(prev => [newPaper, ...prev])
  }

  // ── DELETE ───────────────────────────────────────────
  const handleDelete = (id) => {
    if (!confirm('Delete this paper?')) return
    axios.delete(`${API}/papers/${id}`)
      .then(() => {
        setPapers(prev => prev.filter(p => p.id !== id))
      })
      .catch(err => console.error(err))
  }

  // ── STAR TOGGLE ──────────────────────────────────────
  const handleStar = (paper) => {
    console.log("paper object:", paper)  // ← add this
    const updated = {
      title: paper.title,
      authors: paper.authors,
      year: paper.year,
      journal: paper.journal,
      tags: paper.tags,
      notes: paper.notes,
      status: paper.status,
      starred: !paper.starred,
    }
    axios.put(`${API}/papers/${paper.id}`, updated)
      .then(res => {
        setPapers(prev => prev.map(p => p.id === res.data.id ? res.data : p))
      })
      .catch(err => console.error(err))
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ color: '#7c9ef8', marginBottom: '24px' }}>NeuroTrack 🧠</h1>

      <PaperForm onPaperAdded={handlePaperAdded} />

      {loading && <p>Loading papers...</p>}

      {!loading && papers.length === 0 && (
        <p style={{ color: '#888' }}>No papers yet. Add one!</p>
      )}

      {papers.map(paper => (
        <div key={paper.id} style={{
          background: '#1e2130',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '12px',
          borderLeft: `4px solid ${paper.starred ? '#f6c90e' : '#7c9ef8'}`,
          position: 'relative',
        }}>

          {/* ── Star button ── */}
          <button
            onClick={() => handleStar(paper)}
            title="Toggle star"
            style={{
              position: 'absolute', top: '12px', right: '44px',
              background: 'none', border: 'none',
              fontSize: '18px', cursor: 'pointer',
              opacity: paper.starred ? 1 : 0.3,
            }}
          >⭐</button>

          {/* ── Delete button ── */}
          <button
            onClick={() => handleDelete(paper.id)}
            title="Delete paper"
            style={{
              position: 'absolute', top: '12px', right: '12px',
              background: 'none', border: 'none',
              fontSize: '16px', cursor: 'pointer',
              color: '#e05c5c', opacity: 0.6,
            }}
          >🗑</button>

          <h3 style={{ paddingRight: '70px' }}>{paper.title}</h3>
          <p style={{ color: '#888', fontSize: '14px', margin: '4px 0 8px' }}>
            {paper.authors}{paper.year ? ` · ${paper.year}` : ''}{paper.journal ? ` · ${paper.journal}` : ''}
          </p>

          <span style={{
            fontSize: '12px',
            background: '#2e3250',
            padding: '2px 8px',
            borderRadius: '12px',
            color: STATUS_COLORS[paper.status] || '#7c9ef8',
          }}>
            {paper.status}
          </span>

          {paper.tags && (
            <span style={{ marginLeft: '8px', fontSize: '12px', color: '#555' }}>
              🏷 {paper.tags}
            </span>
          )}

          {paper.notes && (
            <p style={{ marginTop: '10px', fontSize: '13px', color: '#aaa', fontStyle: 'italic' }}>
              {paper.notes}
            </p>
          )}

        </div>
      ))}
    </div>
  )
}

export default App