import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getJSON } from '../services/api.js'

export default function Detail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ok = true
    getJSON(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(d => { if (ok) { setPost(d); setError('') } })
      .catch(() => setError('Failed to load'))
      .finally(() => ok && setLoading(false))
    return () => { ok = false }
  }, [id])

  if (loading) return <p style={{ padding: 16 }}>Loading...</p>
  if (error) return <p className="error">{error}</p>
  if (!post) return <p>Not found.</p>

  return (
    <div className="page">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Link to="/">{'\u2190'} Back</Link>
    </div>
  )
}
