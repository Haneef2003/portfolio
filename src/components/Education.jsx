import './Education.css'

export default function Education() {
  return (
    <section id="education">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">04.</span>
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
        </div>

        <div className="edu-card fade-up">
          <div className="edu-card__watermark">B.TECH</div>

          <div className="edu-icon">🎓</div>

          <div className="edu-body">
            <div className="edu-badge">Computer Science &amp; Artificial Intelligence</div>
            <h3 className="edu-degree">Bachelor of Technology</h3>
            <p className="edu-school">Gates Institute of Technology, Andhra Pradesh</p>
            <div className="edu-meta">
              <span className="edu-years">2021 – 2025</span>
              <span className="edu-dot-sep">·</span>
              <span className="edu-status">Graduated</span>
            </div>
            <div className="edu-highlights">
              <span className="tag tag-purple">React</span>
              <span className="tag tag-teal">JavaScript</span>
              <span className="tag tag-green">Python</span>
              <span className="tag tag-amber">DSA</span>
              <span className="tag tag-purple">AI/ML Fundamentals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
