"use client"

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I am <span className="highlight">Rayimbek Narziyev</span>
            </h1>
            <h2 className="hero-subtitle">Frontend Developer</h2>
            <p className="hero-description">
              I create beautiful, functional, and user-friendly web applications
              using modern technologies like React, Next.js, and TypeScript.
            </p>
            <div className="hero-buttons">
              <Link href="/projects" className="btn btn-primary">
                View Projects
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home-page {
          padding-bottom: 4rem;
        }

        .hero-section {
          padding: 6rem 0;
          background: linear-gradient(135deg, #f6f8ff 0%, #f0f4ff 100%);
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }

        .highlight {
          color: var(--primary);
        }

        .hero-subtitle {
          font-size: 2rem;
          color: var(--secondary);
          margin-bottom: 1.5rem;
        }

        .hero-description {
          font-size: 1.25rem;
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 4rem 0;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.75rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .hero-buttons a {
            width: 100%;
            max-width: 250px;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
