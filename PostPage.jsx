import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePosts } from '../PostContext'
import { timeAgo } from '../utils'

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  )
}

function ThumbsUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
      <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
    </svg>
  )
}

export default function PostPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPost, upvotePost, addComment, deletePost } = usePosts()
  const [commentText, setCommentText] = useState('')

  const post = getPost(id)

  if (!post) {
    return (
      <div className="post-page">
        <p>Post not found.</p>
      </div>
    )
  }

  function handleComment(e) {
    if (e.key === 'Enter' && commentText.trim()) {
      addComment(post.id, commentText.trim())
      setCommentText('')
    }
  }

  function handleDelete() {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id)
      navigate('/')
    }
  }

  return (
    <div className="post-page">
      <div className="post-full">
        <div className="post-meta">Posted {timeAgo(post.createdAt)}</div>
        <div className="post-title">{post.title}</div>
        {post.content && <p className="post-content">{post.content}</p>}
        {post.imageUrl && (
          <img src={post.imageUrl} alt="post" className="post-image" />
        )}
        <div className="post-actions">
          <button className="upvote-btn" onClick={() => upvotePost(post.id)}>
            <ThumbsUpIcon />
            {post.upvotes} upvotes
          </button>
          <div className="edit-delete-btns">
            <button className="icon-btn" onClick={() => navigate(`/edit/${post.id}`)}>
              <PencilIcon />
            </button>
            <button className="icon-btn" onClick={handleDelete}>
              <TrashIcon />
            </button>
          </div>
        </div>
      </div>

      <div className="comments-section">
        {post.comments.map((c, i) => (
          <div key={i} className="comment">- {c}</div>
        ))}
        <input
          className="comment-input"
          type="text"
          placeholder="Leave a comment..."
          value={commentText}
          onChange={e => setCommentText(e.target.value)}
          onKeyDown={handleComment}
        />
      </div>
    </div>
  )
}
