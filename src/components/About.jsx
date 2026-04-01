import './About.css'

const info = [
  { label: 'Name',     value: 'Mohammad Haneef' },
  { label: 'Location', value: 'Andhra Pradesh, India' },
  { label: 'Email',    value: 'haneefmd884@gmail.com', href: 'mailto:haneefmd884@gmail.com' },
  { label: 'Phone',    value: '+91 96527 73620',        href: 'tel:+919652773620' },
  { label: 'GitHub',   value: 'github.com/haneefmd884', href: 'https://github.com/haneefmd884', external: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/haneef', href: 'https://linkedin.com/in/haneef',  external: true },
  { label: 'Status',   value: '● Open to Work', green: true },
]

export default function About() {
  return (
    <section id="about">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">01.</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-line" />
        </div>

        <div className="about-grid">
          <div className="about-text fade-up">
            <p>
              I'm a <strong>Frontend Developer</strong> based in Andhra Pradesh, India, with a
              B.Tech in Computer Science &amp; Artificial Intelligence from Gates Institute of
              Technology (2025).
            </p>
            <p>
              I specialize in building responsive web apps using <strong>React</strong> and modern
              JavaScript. My focus is on clean component architecture, smooth user experiences,
              and well-integrated APIs.
            </p>
            <p>
              Currently I'm deepening my knowledge in <strong>Data Structures &amp; Algorithms</strong>
              {' '}to sharpen my problem-solving skills and prepare for engineering roles.
              I'm actively looking for my first full-time frontend opportunity.
            </p>
          </div>

          <div className="about-info fade-up">
            {info.map((row) => (
              <div className="info-row" key={row.label}>
                <span className="info-label">{row.label}</span>
                {row.href ? (
                  <a
                    className="info-value info-link"
                    href={row.href}
                    target={row.external ? '_blank' : undefined}
                    rel={row.external ? 'noreferrer' : undefined}
                  >
                    {row.value}
                  </a>
                ) : (
                  <span className={`info-value ${row.green ? 'info-green' : ''}`}>
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
