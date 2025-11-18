"use client"

import { Link, useLocation, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import "./Navbar.css"

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [location])

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    setShowMenu(false)
    navigate("/login")
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎧 Music Stream
        </Link>
        <div className="navbar-links">
          {user ? (
            <>
              <Link to="/upload" className={`nav-link ${isActive("/upload") ? "active" : ""}`}>
                Upload Song
              </Link>
              <Link to="/library" className={`nav-link ${isActive("/library") || isActive("/") ? "active" : ""}`}>
                Library
              </Link>
              <div className="user-menu">
                <button className="user-btn" onClick={() => setShowMenu(!showMenu)}>
                  👤 {user.name || "User"}
                </button>
                {showMenu && (
                  <div className="dropdown-menu">
                    <button onClick={handleLogout} className="logout-btn">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${isActive("/login") ? "active" : ""}`}>
                Login
              </Link>
              <Link to="/register" className="nav-link auth-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
