import { useState } from 'react'

const contacts = [
  { label: 'Email',    value: 'yashrpawar7@gmail.com',                   href: 'mailto:yashrpawar7@gmail.com',                color: 'var(--primary)', copyable: true  },
  { label: 'GitHub',   value: 'Yashpawar48',                             href: 'https://github.com/Yashpawar48/default',      color: 'var(--primary)', copyable: false },
  { label: 'LinkedIn', value: 'View Profile',                            href: 'https://surl.li/ajwrvm',                      color: 'var(--accent)',  copyable: false },
  { label: 'CodeChef', value: 'rcp_fy_24262',                            href: 'https://www.codechef.com/users/rcp_fy_24262', color: 'var(--primary)', copyable: false },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    navigator.clipboard.writeText('yashrpawar7@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact">
      <h2 className="section-title">
        <span className="num">04.</span> Contact
      </h2>

      <div style={{ maxWidth: '640px' }}>
        <p style={{ color: 'var(--muted2)', marginBottom: '12px', lineHeight: 1.85, fontSize: '0.97rem' }}>
          I'm actively looking for internship and entry-level opportunities.
          Whether you have a project, a question, or just want to connect — feel free to reach out!
        </p>

        <a href="mailto:yashrpawar7@gmail.com" style={{
          display: 'inline-block', marginBottom: '48px',
          padding: '12px 28px',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          color: '#fff', borderRadius: '8px',
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.82rem', letterSpacing: '1px',
          boxShadow: '0 4px 20px var(--primary-glow)',
          transition: 'box-shadow 0.3s, transform 0.2s',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = '0 6px 28px rgba(56,189,248,0.35)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = '0 4px 20px var(--primary-glow)'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          Say Hello ✉
        </a>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {contacts.map(c => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="card"
              onClick={c.copyable ? handleCopy : undefined}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}
            >
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.73rem', color: c.color,
                letterSpacing: '1.5px', textTransform: 'uppercase',
              }}>
                {c.label}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--muted2)', fontSize: '0.92rem' }}>{c.value} ↗</span>

                {c.copyable && (
                  <span
                    onClick={handleCopy}
                    style={{
                      padding: '3px 10px',
                      border: `1px solid ${copied ? 'var(--accent)' : 'var(--border)'}`,
                      borderRadius: '4px', fontSize: '0.7rem',
                      color: copied ? 'var(--accent)' : 'var(--primary)',
                      fontFamily: "'Space Mono', monospace",
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      userSelect: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
