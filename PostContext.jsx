import { createContext, useContext, useState } from 'react'

const PostContext = createContext()

const INITIAL_POSTS = [
  {
    id: 1,
    title: 'What is your favorite place to get chicken?',
    content: 'I love going to Chic-fil-A, as does my gf',
    imageUrl: 'https://i.imgur.com/qW7ul6U.jpeg',
    upvotes: 3,
    createdAt: Date.now() - 21 * 60 * 60 * 1000,
    comments: [
      'I prefer Popeyes, but I can respect the Chick-fil-A love.',
      "Don't forget about KFC!",
    ],
  },
  {
    id: 2,
    title: "I miss the old Church's Chicken",
    content: '',
    imageUrl: '',
    upvotes: 23,
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    comments: [],
  },
  {
    id: 3,
    title: 'Is McDonald\'s overrated?',
    content: '',
    imageUrl: '',
    upvotes: 11,
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
    comments: [],
  },
  {
    id: 4,
    title: 'Has anyone here had Bojangles?',
    content: '',
    imageUrl: '',
    upvotes: 8,
    createdAt: Date.now() - 8 * 24 * 60 * 60 * 1000,
    comments: [],
  },
]

export function PostProvider({ children }) {
  const [posts, setPosts] = useState(INITIAL_POSTS)
  const [nextId, setNextId] = useState(INITIAL_POSTS.length + 1)

  function createPost({ title, content, imageUrl }) {
    const newPost = {
      id: nextId,
      title,
      content,
      imageUrl,
      upvotes: 0,
      createdAt: Date.now(),
      comments: [],
    }
    setPosts(prev => [newPost, ...prev])
    setNextId(n => n + 1)
    return newPost.id
  }

  function updatePost(id, { title, content, imageUrl }) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, title, content, imageUrl } : p))
    )
  }

  function deletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  function upvotePost(id) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p))
    )
  }

  function addComment(id, comment) {
    setPosts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, comments: [...p.comments, comment] } : p
      )
    )
  }

  function getPost(id) {
    return posts.find(p => p.id === Number(id))
  }

  return (
    <PostContext.Provider
      value={{ posts, createPost, updatePost, deletePost, upvotePost, addComment, getPost }}
    >
      {children}
    </PostContext.Provider>
  )
}
export function usePosts() {
  return useContext(PostContext)
}
