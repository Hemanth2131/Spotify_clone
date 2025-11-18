"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import "../styles/navbar.css"

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          🎧 My Music
        </Link>
        <div className="navbar-links">
          <Link href="/upload" className={`nav-link ${isActive("/upload") ? "active" : ""}`}>
            Upload Song
          </Link>
          <Link href="/library" className={`nav-link ${isActive("/library") || isActive("/") ? "active" : ""}`}>
            Library
          </Link>
        </div>
      </div>
    </nav>
  )
}
