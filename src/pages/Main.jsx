import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getJSON } from '../services/api.js'

export default function Main(){
  const [posts, setPosts] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { logout } = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    let ok = true
    setLoading(true)
    getJSON('https://jsonplaceholder.typicode.com/posts')
      .then(d => { if(ok){ setPosts(d); setError('') }})
      .catch(() => setError('Failed to load'))
      .finally(() => ok && setLoading(false))
    return () => { ok = false }
  }, [])

  const filtered = useMemo(
    () => posts.filter(p => p.title.toLowerCase().includes(q.toLowerCase())),
    [posts, q]
  )

  return (
    <div className="page">
      <header className="topbar">
        <input className="search" placeholder="Search posts..." value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={() => { logout(); nav('/login', { replace: true }) }}>Logout</button>
      </header>

      {loading && <p style={{padding:16}}>Loading…</p>}
      {error && <p className="error">{error}</p>}

      <ul className="list">
        {filtered.map(p => (
          <li key={p.id} className="item">
            <Link to={`/detail/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
