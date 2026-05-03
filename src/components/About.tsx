const education = [
  { label: 'B.Tech (Pursuing)', school: 'R. C. Patel Institute of Technology, Shirpur', result: 'CGPA 7.12' },
]

const socials = [
  { name: 'GitHub',   url: 'https://github.com/Yashpawar48' },
  { name: 'LinkedIn', url: 'https://surl.li/ajwrvm' },
  { name: 'CodeChef', url: 'https://www.codechef.com/users/rcp_fy_24262' },
  { name: 'Leetcode', url: 'https://leetcode.com/u/23yash_pawar/' },
]

export default function About() {
  return (
    <section id="about" style={{ padding: '80px 0' }}>
      <h2 className="section-title">
        <span className="num">01.</span> About Me
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 0.9fr',
        gap: '48px',
        alignItems: 'start'
      }}>

        {/* Bio */}
        <div>
          <p style={{ color: '#94a3b8', lineHeight: 1.9, marginBottom: '16px', fontSize: '0.97rem' }}>
            I’m a Computer Engineering student with a strong interest in building clean, functional web applications.
            I have hands-on experience with JavaScript, REST APIs, and responsive UI design, and I enjoy creating
            projects that balance usability with visual clarity.
          </p>

          <p style={{ color: '#94a3b8', lineHeight: 1.9, marginBottom: '28px', fontSize: '0.97rem' }}>
            Beyond development, I have a strong passion for video editing and sketching, where I explore creativity
            through visuals and storytelling. I also stay updated with the latest trends by following tech blogs and
            continuously learning new tools and technologies.
          </p>

          {/* Socials */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {socials.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '6px 18px',
                  border: '1px solid rgba(139,92,246,0.3)',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  color: '#8b5cf6',
                  fontFamily: "'Space Mono', monospace",
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#8b5cf6'
                  e.currentTarget.style.background = 'rgba(139,92,246,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {s.name} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Education */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {education.map((edu) => (
            <div key={edu.label} className="card" style={{
              borderLeft: '3px solid #8b5cf6',
              borderRadius: '0 10px 10px 0',
            }}>
              <p style={{
                fontFamily: "'Space Mono', monospace",
                color: '#8b5cf6',
                fontSize: '0.72rem',
                letterSpacing: '1.5px',
                marginBottom: '5px',
                textTransform: 'uppercase',
              }}>
                {edu.label}
              </p>

              <p style={{ color: '#e2e8f0', fontSize: '0.93rem', fontWeight: 500 }}>
                {edu.school}
              </p>

              <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
                {edu.result}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}