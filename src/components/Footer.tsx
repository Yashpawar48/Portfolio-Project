export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '36px 48px',
      textAlign: 'center',
      position: 'relative',
      zIndex: 1,
    }}>
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: '0.78rem',
        color: 'var(--muted)',
        letterSpacing: '0.5px',
      }}>
        Designed &amp; Built by{' '}
        <span style={{
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 700,
        }}>
          Yash Pawar
        </span>
        {' '}· {new Date().getFullYear()}
      </p>
    </footer>
  )
}
