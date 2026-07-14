export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Bogar — Construido con React
        </p>
        <p className="footer-tagline">Siempre aprendiendo, siempre creando.</p>
      </div>
      <style>{`
        .footer {
          border-top: 1px solid var(--border);
          padding: 32px 0;
          margin-top: 40px;
        }
        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-align: center;
        }
        .footer-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        .footer-tagline {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.3);
        }
      `}</style>
    </footer>
  )
}
