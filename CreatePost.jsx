import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../PostContext'

export default function CreatePost() {
  const { createPost } = usePosts()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  function handleSubmit() {
    if (!title.trim()) return
    const id = createPost({ title: title.trim(), content, imageUrl })
    navigate(`/post/${id}`)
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
          placeholder="Comment Here (Optional)"
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL (Optional)"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
        />
        <button className="btn-primary" onClick={handleSubmit}>
          Create Post
        </button>
      </div>
    </div>
  )
}
