import './App.css'

import { Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import FindPartners from './pages/FindPartners'
import Profile from './pages/Profile'

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="logo">
          📚 StudyPartner
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/find">Find Partners</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-register">
            Register
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/find" element={<FindPartners />} />
        <Route path="/profile/:id" element={<Profile />} />
      </Routes>

      <footer className="footer">
        <h3>📚 StudyPartner Finder</h3>
        <p>Learn Together. Grow Together. Succeed Together.</p>
        <p>© 2026 StudyPartner Finder</p>
      </footer>
    </div>
  )
}

export default App