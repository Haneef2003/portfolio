import './Skills.css'

const skillGroups = [
  {
    label: 'Languages',
    color: 'purple',
    skills: ['JavaScript ES6+', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Frameworks & Styling',
    color: 'teal',
    skills: ['React', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  },
  {
    label: 'Tools & Platforms',
    color: 'green',
    skills: ['Git', 'GitHub', 'VS Code', 'MS Excel'],
  },
  {
    label: 'Core Concepts',
    color: 'amber',
    skills: ['DOM Manipulation', 'API Integration', 'Event Handling', 'LocalStorage', 'State Management', 'Basic DSA'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-wrapper">
        <div className="section-header fade-up">
          <span className="section-num">02.</span>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-line" />
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card fade-up" key={group.label}>
              <div className={`skill-card__label skill-card__label--${group.color}`}>
                {group.label}
              </div>
              <div className="skill-tags">
                {group.skills.map((s) => (
                  <span className={`tag tag-${group.color}`} key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
