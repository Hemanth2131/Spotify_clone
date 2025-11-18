"use client"

import type React from "react"

import { useState } from "react"
import axios from "axios"
import "../styles/upload.css"

interface FormData {
  title: string
  artist: string
  file: File | null
}

export default function Upload() {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    artist: "",
    file: null,
  })
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const apiUrl = process.env.NEXT_PUBLIC_API_URL

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFormData((prev) => ({
      ...prev,
      file: file || null,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    if (!formData.title || !formData.artist || !formData.file) {
      setMessage("Please fill in all fields and select a song file")
      setLoading(false)
      return
    }

    const multipartFormData = new FormData()
    multipartFormData.append("title", formData.title)
    multipartFormData.append("artist", formData.artist)
    multipartFormData.append("file", formData.file)

    try {
      const response = await axios.post(`${apiUrl}/songs/upload`, multipartFormData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      setMessage("✓ Song uploaded successfully!")
      setFormData({ title: "", artist: "", file: null })
      setTimeout(() => setMessage(""), 3000)
    } catch (error: any) {
      setMessage(`✗ ${error.response?.data?.message || "Upload failed. Please try again."}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="upload-page">
      <div className="upload-container">
        <h1 className="upload-heading">Upload Your Song</h1>
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-group">
            <label htmlFor="title">Song Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter song title"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="artist">Artist Name</label>
            <input
              id="artist"
              type="text"
              name="artist"
              value={formData.artist}
              onChange={handleInputChange}
              placeholder="Enter artist name"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="file">Song File (Audio)</label>
            <input
              id="file"
              type="file"
              name="file"
              onChange={handleFileChange}
              accept="audio/*"
              className="form-input-file"
            />
            {formData.file && <p className="file-name">📎 {formData.file.name}</p>}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Uploading..." : "Upload Song"}
          </button>
        </form>

        {message && <div className={`message ${message.includes("✓") ? "success" : "error"}`}>{message}</div>}
      </div>
    </div>
  )
}
