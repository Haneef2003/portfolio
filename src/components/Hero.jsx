import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow hero-glow--top" />
      <div className="hero-glow hero-glow--bottom" />

      <div className="hero-content">
        <div className="hero-tag">
          <span className="hero-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-heading">
          <span className="hero-heading__line1">Mohammad</span>
          <span className="hero-heading__line2">Haneef</span>
        </h1>

        <p className="hero-role">Frontend Developer</p>

        <p className="hero-desc">
          Crafting responsive web experiences with React &amp; JavaScript.
          Passionate about clean code, seamless UI, and turning ideas into
          working interfaces.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View Projects →</a>
          <a href="/haneef_resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">
            Download Resume ↓
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat__num">3<span>+</span></span>
            <span className="hero-stat__label">Projects Built</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat__num">2025</span>
            <span className="hero-stat__label">Graduate</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat__num">CS<span> + AI</span></span>
            <span className="hero-stat__label">Specialization</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  )
}
