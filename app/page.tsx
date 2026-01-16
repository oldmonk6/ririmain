"use client"

import type React from "react"

import { useState } from "react"
import axios from "axios"
import "./styles.css"

export default function Page() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return

    setLoading(true)
    setResult(null)

    const formData = new FormData()
    formData.append("report", file)

    try {
      const res = await axios.post("http://localhost:3001/api/analyze-report", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })

      setResult(res.data)
    } catch (err) {
      console.error(err)
      alert("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">🏥</div>
            <span className="logo-text">MedVision</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <h1 className="hero-title">Medical Report Analysis</h1>
          <p className="hero-subtitle">
            Upload your medical PDF report to receive a comprehensive AI-powered summary with visual highlights of
            affected body parts
          </p>
        </section>

        {/* Upload Card */}
        <div className="upload-card">
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="file-input-wrapper">
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="file-input"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="file-input-label">
                <span className="file-icon">📄</span>
                <span>Choose PDF Report</span>
              </label>
              {file && <div className="file-name">Selected: {file.name}</div>}
            </div>

            <button type="submit" disabled={!file || loading} className="analyze-button">
              {loading && <span className="loading-spinner"></span>}
              {loading ? "Analyzing Report..." : "Analyze Report"}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {result && (
          <div className="results-section">
            {/* Summary Card */}
            <div className="result-card">
              <h2 className="card-title">
                <span className="card-icon">📋</span>
                Medical Summary
              </h2>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Condition</span>
                  <p className="info-value">{result.condition}</p>
                </div>
                <div className="info-item">
                  <span className="info-label">Causes</span>
                  <p className="info-value">{result.causes}</p>
                </div>
                <div className="info-item">
                  <span className="info-label">Affected Body Part</span>
                  <p className="info-value">{result.bodyPart}</p>
                </div>
              </div>
            </div>

            {/* Treatment Card */}
            <div className="result-card">
              <h2 className="card-title">
                <span className="card-icon">💊</span>
                Treatment & Management
              </h2>
              <ul className="treatment-list">
                {Array.isArray(result.treatmentAdvice) ? (
                  result.treatmentAdvice.map((item: string, idx: number) => (
                    <li key={idx} className="treatment-item">
                      {item}
                    </li>
                  ))
                ) : (
                  <li className="treatment-item">{result.treatmentAdvice}</li>
                )}
              </ul>
            </div>

            {/* Visual Highlight Card */}
            <div className="result-card">
              <h2 className="card-title">
                <span className="card-icon">🔍</span>
                Visual Highlight
              </h2>
              {result.imageResult && result.imageResult.imageBase64 ? (
                <div className="image-wrapper">
                  <img
                    src={`data:image/png;base64,${result.imageResult.imageBase64}`}
                    alt="Affected body part visualization"
                    className="body-part-image"
                  />
                </div>
              ) : (
                <p className="no-image-text">Visual image not available for this report.</p>
              )}
            </div>

            {/* Disclaimer */}
            {result.disclaimer && (
              <div className="disclaimer">
                <strong>Important Disclaimer:</strong> {result.disclaimer}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
