import { useState, useEffect } from 'react'

// ─── PUT YOUR IMAGE IN src/assets/ AND UPDATE THIS ───
const codingImg = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800'
// If PNG: import codingImg from '../assets/coding.png'

const roles = [
  'Web Developer',
  'Problem Solver',
  'Video Editor',
  'CS Student',
  'Creative Coder',
]

export default function Hero() {
  const [visible, setVisible]     = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting]   = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  // Typewriter
  useEffect(() => {
    const current = roles[roleIndex]
    if (!deleting && charIndex < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1))
        setCharIndex(i => i + 1)
      }, 80)
      return () => clearTimeout(t)
    }
    if (!deleting && charIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), 1800)
      return () => clearTimeout(t)
    }
    if (deleting && charIndex > 0) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1))
        setCharIndex(i => i - 1)
      }, 45)
      return () => clearTimeout(t)
    }
    if (deleting && charIndex === 0) {
      setDeleting(false)
      setRoleIndex(i => (i + 1) % roles.length)
    }
  }, [charIndex, deleting, roleIndex])

  const base: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: 'opacity 0.7s ease, transform 0.7s ease',
  }

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '0 48px',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
        gap: '56px',
      }}
    >
      {/* Background orb */}
      <div style={{
        position: 'absolute', top: '20%', right: '5%',
        width: '420px', height: '420px', borderRadius: '50%',
        background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ── LEFT: Text ── */}
      <div style={{ flex: 1, position: 'relative', zIndex: 1 }}>

        <p style={{
          ...base, transitionDelay: '0s',
          fontFamily: "'Space Mono', monospace",
          color: 'var(--primary)',
          fontSize: '0.9rem',
          letterSpacing: '4px',
          marginBottom: '16px',
        }}>
          Hello, I'm
        </p>

        {/* Name — uses CSS variable so dark=gradient white→blue, light=dark navy→blue */}
        <h1
          style={{
            ...base, transitionDelay: '0.1s',
            fontFamily: "'Space Mono', monospace",
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            lineHeight: 1.08,
            marginBottom: '16px',
          }}
        >
          {/* Inner span carries the gradient — avoids -webkit-text-fill-color
              fighting with the parent's color in light mode */}
          <span style={{
            background: 'var(--hero-name)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Yash Pawar.
          </span>
        </h1>

        {/* Typewriter */}
        <div style={{
          ...base, transitionDelay: '0.1s',
          fontFamily: "'Space Mono', monospace",
          fontSize: 'clamp(0.9rem, 2.5vw, 1.4rem)',
          color: 'var(--accent)',
          marginBottom: '24px',
          minHeight: '2rem',
          display: 'flex',
          alignItems: 'center',
        }}>
          {displayed}
          <span style={{
            display: 'inline-block',
            width: '2px', height: '1.2em',
            background: 'var(--accent)',
            marginLeft: '3px',
            animation: 'blink 1s step-end infinite',
          }} />
        </div>

        <p style={{
          ...base, transitionDelay: '0.3s',
          maxWidth: '480px',
          color: 'var(--muted)',
          fontSize: '1rem',
          lineHeight: 1.85,
          marginBottom: '40px',
        }}>
          I enjoy combining technology with creativity — building web apps,
          solving real problems, and turning ideas into clean, functional projects.
          Currently pursuing B.Tech in Computer Engineering at RCPIT, Shirpur.
        </p>

        <div style={{
          ...base, transitionDelay: '0.4s',
          display: 'flex', gap: '16px', flexWrap: 'wrap',
        }}>
          <a href="#projects" style={{
            padding: '13px 28px',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            color: '#fff',
            borderRadius: '8px',
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.82rem',
            letterSpacing: '1px',
            fontWeight: 700,
            boxShadow: '0 4px 20px var(--primary-glow)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 28px rgba(56,189,248,0.35)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px var(--primary-glow)'
            }}
          >
            View Projects
          </a>
          <a href="#contact" style={{
            padding: '13px 28px',
            border: '1px solid var(--border)',
            color: 'var(--primary)',
            borderRadius: '8px',
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.82rem',
            letterSpacing: '1px',
            transition: 'border-color 0.2s, background 0.2s',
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
            Contact Me
          </a>
        </div>
      </div>

      {/* ── RIGHT: Coding image ── */}
      <div style={{
        ...base, transitionDelay: '0.5s',
        flex: '0 0 360px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Glow ring behind image */}
        <div style={{
          position: 'absolute', inset: '-12px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          opacity: 0.15, zIndex: 0,
        }} />

        {/* Gradient border frame */}
        <div style={{
          position: 'absolute', inset: '-2px',
          borderRadius: '22px',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          zIndex: 0,
        }} />

        {/* Actual image */}
        <img
          src={codingImg}
          alt="Coding setup"
          style={{
            position: 'relative', zIndex: 1,
            width: '100%', height: '420px',
            objectFit: 'cover',
            borderRadius: '20px',
            display: 'block',
            filter: 'brightness(0.92) saturate(1.1)',
          }}
        />

        {/* Badge — bottom left */}
        <div style={{
          position: 'absolute', bottom: '20px', left: '-20px', zIndex: 2,
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '10px 16px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: 'var(--primary)', letterSpacing: '1px' }}>
            🎓 B.Tech CSE
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text)', marginTop: '2px' }}>
            RCPIT, Shirpur
          </p>
        </div>

        {/* Badge — top right */}
        <div style={{
          position: 'absolute', top: '20px', right: '-20px', zIndex: 2,
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '10px 16px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '1px' }}>
            💻 Open to
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text)', marginTop: '2px' }}>
            Internships
          </p>
        </div>
      </div>
    </section>
  )
}
