"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import SongCard from "./song-card"
import "../styles/library.css"

interface Song {
  id?: string
  _id?: string
  title: string
  artist: string
  coverUrl?: string
  songUrl: string
  genre?: string
  year?: number
}

export default function Library() {
  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${apiUrl}/songs/all`)
        setSongs(response.data)
        setError("")
      } catch (err) {
        setError("Failed to load songs. Please try again later.")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchSongs()
  }, [apiUrl])

  return (
    <div className="library-page">
      <div className="library-container">
        <h1 className="library-heading">Your Library</h1>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading your songs...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
          </div>
        )}

        {!loading && !error && songs.length === 0 && (
          <div className="empty-state">
            <p className="empty-icon">🎵</p>
            <p className="empty-text">No songs yet</p>
            <p className="empty-subtext">Upload your first song to get started</p>
          </div>
        )}

        {!loading && !error && songs.length > 0 && (
          <div className="songs-grid">
            {songs.map((song) => (
              <SongCard key={song.id || song._id} song={song} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
