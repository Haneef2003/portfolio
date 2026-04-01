import { useState } from 'react'
import './Resume.css'

export default function Resume() {
  const [loaded, setLoaded] = useState(false)

  return (
    <section id="resume">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">05.</span>
          <h2 className="section-title">Resume</h2>
          <div className="section-line" />
        </div>

        <div className="resume-actions fade-up">
          <a
            href="/haneef_resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Open in New Tab ↗
          </a>
          <a
            href="/haneef_resume.pdf"
            download="Mohammad_Haneef_Resume.pdf"
            className="btn-outline"
          >
            Download PDF ↓
          </a>
        </div>

        <div className="resume-frame-wrapper fade-up">
          {!loaded && (
            <div className="resume-loading">
              <div className="resume-loading__spinner" />
              <span>Loading resume…</span>
            </div>
          )}
          <iframe
            src="/haneef_resume.pdf"
            title="Mohammad Haneef Resume"
            className={`resume-iframe ${loaded ? 'visible' : ''}`}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </section>
  )
}
