import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePosts } from '../PostContext'

export default function EditPost() {
  const { id } = useParams()
  const { getPost, updatePost } = usePosts()
  const navigate = useNavigate()
  const post = getPost(id)

  const [title, setTitle] = useState(post?.title || '')
  const [content, setContent] = useState(post?.content || '')
  const [imageUrl, setImageUrl] = useState(post?.imageUrl || '')

  if (!post) return <div className="form-page"><p>No post found.</p></div>

  function handleSubmit() {
    if (!title.trim()) return
    updatePost(post.id, { title: title.trim(), content, imageUrl })
    navigate(`/post/${post.id}`)
  }

  return (
    <div className="form-page">
      <div className="form-card">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <input
          type="text"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
        />
        <button className="btn-primary" onClick={handleSubmit}>
          Update Post
        </button>
      </div>
    </div>
  )
}
