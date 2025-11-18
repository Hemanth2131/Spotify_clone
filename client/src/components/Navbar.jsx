import { Link, useLocation } from "react-router-dom"
import "./Navbar.css"

function Navbar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎧 My Music
        </Link>
        <div className="navbar-links">
          <Link to="/upload" className={`nav-link ${isActive("/upload") ? "active" : ""}`}>
            Upload Song
          </Link>
          <Link to="/library" className={`nav-link ${isActive("/library") || isActive("/") ? "active" : ""}`}>
            Library
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
