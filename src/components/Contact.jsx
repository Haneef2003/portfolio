import './Contact.css'

const contactLinks = [
  {
    icon: '✉',
    label: 'Email',
    value: 'haneefmd884@gmail.com',
    href: 'mailto:haneefmd884@gmail.com',
    color: 'purple',
  },
  {
    icon: '☎',
    label: 'Phone',
    value: '+91 96527 73620',
    href: 'tel:+919652773620',
    color: 'green',
  },
  {
    icon: '⌥',
    label: 'GitHub',
    value: 'github.com/haneefmd884',
    href: 'https://github.com/haneefmd884',
    color: 'muted',
    external: true,
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/haneef',
    href: 'https://linkedin.com/in/haneef',
    color: 'teal',
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">06.</span>
          <h2 className="section-title">Get in Touch</h2>
          <div className="section-line" />
        </div>

        <div className="contact-grid">
          <div className="contact-left fade-up">
            <p className="contact-intro">
              I'm actively looking for frontend developer roles. Whether you have a full-time
              opportunity, a freelance project, or just want to connect — feel free to reach out!
            </p>

            <div className="contact-links">
              {contactLinks.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="contact-link"
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                >
                  <div className={`contact-link__icon contact-link__icon--${c.color}`}>
                    {c.icon}
                  </div>
                  <div className="contact-link__text">
                    <span className="contact-link__label">{c.label}</span>
                    <span className="contact-link__value">{c.value}</span>
                  </div>
                  <span className="contact-link__arrow">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-cta fade-up">
            <div className="contact-cta__inner">
              <div className="contact-cta__glow" />
              <h3 className="contact-cta__heading">Let's build something together</h3>
              <p className="contact-cta__body">
                Open to frontend developer positions, internships, and freelance projects.
                I'm quick to learn, collaborative by nature, and love turning ideas into
                clean, working interfaces.
              </p>
              <a href="mailto:haneefmd884@gmail.com" className="btn-primary">
                Send Email →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
