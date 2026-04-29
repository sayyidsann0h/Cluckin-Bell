import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { usePosts } from '../PostContext'
import { timeAgo } from '../utils'

export default function Home() {
  const { posts } = usePosts()
  const [sort, setSort] = useState('newest')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''

  let filtered = posts.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (sort === 'newest') {
    filtered = [...filtered].sort((a, b) => b.createdAt - a.createdAt)
  } else {
    filtered = [...filtered].sort((a, b) => b.upvotes - a.upvotes)
  }

  return (
    <div className="feed">
      <div className="sort-bar">
        <span>Order by:</span>
        <button
          className={`sort-btn${sort === 'newest' ? ' active' : ''}`}
          onClick={() => setSort('newest')}
        >
          Newest Piece
        </button>
        <button
          className={`sort-btn${sort === 'popular' ? ' active' : ''}`}
          onClick={() => setSort('popular')}
        >
          Hottest out the Fryer! 
        </button>
      </div>

      {filtered.length === 0 && (
        <p style={{ color: '#888', marginTop: '2rem', textAlign: 'center' }}>
          No posts found.
        </p>
      )}

      {filtered.map(post => (
        <div
          key={post.id} className="post-card" role="button" tabIndex="0" onClick={() => navigate(`/post/${post.id}`)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { navigate(`/post/${post.id}`) } }}
        >
          <div className="post-meta">Posted {timeAgo(post.createdAt)}</div>
          <div className="post-title">{post.title}</div>
          <div className="post-upvotes">{post.upvotes} upvotes </div>
        </div>
      ))}
    </div>
  )
}
