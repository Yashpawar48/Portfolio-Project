const projects = [
  {
    title: 'Recipe Pro',
    context: 'Computer Engineering — 3rd Semester',
    description:
      'A web-based recipe search application that lets users find recipes using an external API. Features include recipe search, random recipe generation, and detailed recipe viewing with a fully responsive interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    github: 'https://github.com/Yashpawar48/default',
    live: '',
  },
  {
    title: 'Akatsuki Draft Platform',
    context: 'Akatsuki Coding Club — React Cohort 2.0',
    description:
      'A full-featured draft platform built for the Akatsuki Coding Club. Developed with React, TypeScript, and Tailwind CSS, and deployed live on Vercel as part of the React Cohort 2.0 post-event task.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/Yashpawar48/Akatsuki-Draft-Platform',
    live: 'https://akatsuki-draft-platform-red.vercel.app',
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">
        <span className="num">02.</span> Projects
      </h2>

      <div style={{ display: 'grid', gap: '24px' }}>
        {projects.map(p => (
          <div key={p.title} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            {/* Top gradient bar */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '3px',
              background: 'linear-gradient(90deg, var(--primary), var(--accent))',
            }} />

            <div style={{ paddingTop: '8px' }}>
              {/* Header */}
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px',
                marginBottom: '14px',
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '1.1rem', color: 'var(--white)', marginBottom: '4px',
                  }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--accent)' }}>{p.context}</p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <a href={p.github} target="_blank" rel="noreferrer"
                    style={{
                      padding: '6px 16px',
                      border: '1px solid var(--border)',
                      borderRadius: '6px', fontSize: '0.77rem',
                      color: 'var(--primary)',
                      fontFamily: "'Space Mono', monospace",
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--primary)'
                      e.currentTarget.style.background = 'var(--primary-glow)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    GitHub ↗
                  </a>

                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer"
                      style={{
                        padding: '6px 16px',
                        border: '1px solid rgba(139,92,246,0.25)',
                        borderRadius: '6px', fontSize: '0.77rem',
                        color: 'var(--accent)',
                        fontFamily: "'Space Mono', monospace",
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = 'var(--accent)'
                        e.currentTarget.style.background = 'var(--accent-glow)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = 'rgba(139,92,246,0.25)'
                        e.currentTarget.style.background = 'transparent'
                      }}
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>

              <p style={{ color: 'var(--muted2)', lineHeight: 1.75, marginBottom: '20px', fontSize: '0.95rem' }}>
                {p.description}
              </p>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {p.tech.map(t => (
                  <span key={t} style={{
                    padding: '4px 12px',
                    background: 'var(--primary-glow)',
                    border: '1px solid var(--border)',
                    borderRadius: '4px', fontSize: '0.73rem',
                    color: 'var(--primary)',
                    fontFamily: "'Space Mono', monospace",
                    letterSpacing: '0.5px',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
