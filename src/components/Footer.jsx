import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#home" className="footer-logo">MH<span>.</span></a>
        <p className="footer-copy">
          Designed &amp; Built by <span>Mohammad Haneef</span> · {year}
        </p>
        <div className="footer-links">
          <a href="https://github.com/haneefmd884" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/haneef" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:haneefmd884@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}
