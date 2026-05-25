import { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:8000'

const emptyForm = {
  title: '',
  authors: '',
  year: '',
  journal: '',
  tags: '',
  notes: '',
  status: 'unread',
  starred: false,
}

function PaperForm({ onPaperAdded }) {
  const [form, setForm] = useState(emptyForm)
  const [open, setOpen] = useState(false)

  // ← This is your onChange handler — updates only the changed field
  const handle = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const submit = () => {
    if (!form.title.trim()) return alert('Title is required')
    axios.post(`${API}/papers`, {
      ...form,
      year: form.year ? parseInt(form.year) : null,
    })
    .then(res => {
      onPaperAdded(res.data)   // ← tell the parent: "here's the new paper"
      setForm(emptyForm)
      setOpen(false)
    })
    .catch(err => console.error(err))
  }

  const fieldStyle = {
    width: '100%',
    padding: '8px 12px',
    background: '#2e3250',
    border: '1px solid #3a3f6b',
    borderRadius: '6px',
    color: '#e0e0e0',
    fontSize: '14px',
    marginBottom: '12px',
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: '#7c9ef8',
          color: '#0f1117',
          border: 'none',
          borderRadius: '6px',
          padding: '10px 20px',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        {open ? '✕ Cancel' : '+ Add Paper'}
      </button>

      {open && (
        <div style={{
          background: '#1e2130',
          borderRadius: '8px',
          padding: '20px',
          marginTop: '12px',
        }}>
          <input
            name="title" placeholder="Title *"
            value={form.title} onChange={handle}
            style={fieldStyle}
          />
          <input
            name="authors" placeholder="Authors"
            value={form.authors} onChange={handle}
            style={fieldStyle}
          />
          <input
            name="year" placeholder="Year" type="number"
            value={form.year} onChange={handle}
            style={{ ...fieldStyle, width: '30%' }}
          />
          <input
            name="journal" placeholder="Journal"
            value={form.journal} onChange={handle}
            style={fieldStyle}
          />
          <input
            name="tags" placeholder="Tags (comma-separated: fMRI, network, autism)"
            value={form.tags} onChange={handle}
            style={fieldStyle}
          />
          <textarea
            name="notes" placeholder="Notes..."
            value={form.notes} onChange={handle}
            rows={3}
            style={{ ...fieldStyle, resize: 'vertical' }}
          />
          <select
            name="status" value={form.status} onChange={handle}
            style={fieldStyle}
          >
            <option value="unread">Unread</option>
            <option value="reading">Reading</option>
            <option value="done">Done</option>
          </select>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', cursor: 'pointer' }}>
            <input
              type="checkbox" name="starred"
              checked={form.starred} onChange={handle}
            />
            ⭐ Starred
          </label>
          <button
            onClick={submit}
            style={{
              background: '#4caf7d',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '10px 24px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Save Paper
          </button>
        </div>
      )}
    </div>
  )
}

export default PaperForm