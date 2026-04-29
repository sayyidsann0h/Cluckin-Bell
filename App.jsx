import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PostProvider } from './PostContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PostPage from './pages/PostPage'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'

export default function App() {
  return (
    <PostProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostPage />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>
      </BrowserRouter>
    </PostProvider>
  )
}
