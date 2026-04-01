import './Projects.css'

const projects = [
  {
    icon: '📝',
    name: 'Notes App',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    liveUrl: '#',
    githubUrl: 'https://github.com/haneefmd884',
    bullets: [
      'Responsive note management app using React functional components and hooks',
      'Dynamic state handling for real-time adding and deleting of notes',
      'Improved UI responsiveness and utility with Tailwind CSS',
      'Optimized rendering for better performance and minimal re-renders',
    ],
  },
  {
    icon: '✅',
    name: 'To-Do List App',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    liveUrl: '#',
    githubUrl: 'https://github.com/haneefmd884',
    bullets: [
      'Fully functional task manager with complete CRUD operations',
      'LocalStorage integration for persistent data across sessions',
      'Application state managed using arrays and efficient DOM updates',
      'Real-time UI updates triggered on every user action',
    ],
  },
  {
    icon: '🎲',
    name: 'Dice Game',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: null,
    githubUrl: 'https://github.com/haneefmd884',
    bullets: [
      '2-player turn-based game using JavaScript logic and randomization',
      'Applied conditional logic for robust game flow control',
      'Responsive CSS layout that works across all screen sizes',
    ],
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">03.</span>
          <h2 className="section-title">Projects</h2>
          <div className="section-line" />
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card fade-up" key={p.name}>
              <div className="project-card__top-bar" />

              <div className="project-header">
                <div className="project-icon">{p.icon}</div>
                <div className="project-links">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="project-link">
                      Live ↗
                    </a>
                  )}
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="project-link">
                    GitHub
                  </a>
                </div>
              </div>

              <h3 className="project-name">{p.name}</h3>

              <div className="project-stack">
                {p.stack.map((s) => (
                  <span className="stack-pill" key={s}>{s}</span>
                ))}
              </div>

              <ul className="project-bullets">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
