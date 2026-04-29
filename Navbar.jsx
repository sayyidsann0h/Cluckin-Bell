import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSearch(e) {
    if (e.key === 'Enter' && query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Cluckin' Bell</Link>
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleSearch}
        />
      </div>
      <div className="navbar-links">
        <Link to="/">Chicken Coop (Home)</Link>
        <Link to="/create">Create A New Cluckin' Post</Link>
      </div>
    </nav>
  )
}
