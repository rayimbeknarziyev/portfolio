"use client"

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; {currentYear} Rayimbek Narziyev. All rights reserved.</p>
          <p>Frontend Developer specializing in modern web technologies</p>
        </div>
      </div>
      <style jsx>{`
        .footer {
          background-color: var(--surface);
          padding: 2rem 0;
          margin-top: auto;
          border-top: 1px solid var(--border);
        }

        .footer-content {
          text-align: center;
          color: var(--text-light);
        }

        .footer-content p:first-child {
          font-weight: 500;
          color: var(--text-dark);
          margin-bottom: 0.5rem;
        }

        .footer-content p:last-child {
          font-size: 0.875rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
