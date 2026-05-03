const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    colorVar: 'var(--primary)',
    skills: ['C', 'Java', 'JavaScript'],
  },
  {
    category: 'Web Dev',
    icon: '</>',
    colorVar: 'var(--accent)',
    skills: ['HTML', 'CSS', 'REST APIs', 'Responsive Design'],
  },
  {
    category: 'Tools',
    icon: '⚙',
    colorVar: 'var(--primary)',
    skills: ['VS Code', 'MySQL Workbench', 'Git (Basic)', 'Live Server'],
  },
  {
    category: 'Concepts',
    icon: '◈',
    colorVar: 'var(--accent)',
    skills: ['OOP', 'DSA', 'Database Connectivity', 'Problem Solving'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">
        <span className="num">03.</span> Skills
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '20px',
      }}>
        {skillGroups.map(group => (
          <div key={group.category} className="card">
            <div style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              marginBottom: '18px', paddingBottom: '12px',
              borderBottom: '1px solid var(--border)',
            }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '1rem', color: group.colorVar }}>
                {group.icon}
              </span>
              <p style={{
                fontFamily: "'Space Mono', monospace",
                color: group.colorVar,
                fontSize: '0.75rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}>
                {group.category}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {group.skills.map(skill => (
                <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: group.colorVar,
                    flexShrink: 0,
                  }} />
                  <span style={{ color: 'var(--text)', fontSize: '0.93rem' }}>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
