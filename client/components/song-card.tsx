"use client"

import type React from "react"

import { useRef, useState } from "react"
import "../styles/song-card.css"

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

interface SongCardProps {
  song: Song
}

export default function SongCard({ song }: SongCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleEnded = () => {
    setIsPlaying(false)
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number.parseFloat(e.target.value)
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const formatTime = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return "0:00"
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="song-card">
      <div className="card-cover">
        <img
          src={song.coverUrl || "/placeholder.svg?height=200&width=200&query=music+album+cover" || "/placeholder.svg"}
          alt={`${song.title} cover`}
          className="cover-image"
        />
        <div className="cover-overlay">
          <button className="play-button" onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? "⏸" : "▶"}
          </button>
        </div>
      </div>

      <div className="card-content">
        <h3 className="song-title">{song.title}</h3>
        <p className="song-artist">{song.artist}</p>
        {song.genre && <p className="song-genre">{song.genre}</p>}
        {song.year && <p className="song-year">{song.year}</p>}
      </div>

      <div className="audio-player">
        <audio
          ref={audioRef}
          src={song.songUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        />

        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleProgressChange}
          className="progress-bar"
          aria-label="Song progress"
        />

        <div className="time-display">
          <span className="current-time">{formatTime(currentTime)}</span>
          <span className="duration">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  )
}
