"use client";

import { SkillCategory } from "../types";

const AboutPage = () => {
  const skills: SkillCategory[] = [
    {
      category: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Figma", "Chrome DevTools"],
    },
  ];

  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>About Me</h1>
          <p>Get to know more about my background and skills</p>
        </div>

        <div className="about-content">
          {/* Profile Section */}
          <div className="profile-section card">
            <div className="profile-image">
              <div className="image-placeholder">
                <img src="/myimage.jpg" alt="" />
              </div>
            </div>
            <div className="profile-info">
              <h2>Rayimbek Narziyev</h2>
              <h3>Frontend Developer</h3>
              <p>
                Passionate frontend developer with expertise in creating
                responsive, accessible, and performant web applications. I love
                turning complex problems into simple, beautiful designs.
              </p>
              <p>
                Currently focused on modern JavaScript frameworks and building
                user-centric applications with clean code and best practices.
              </p>
            </div>
          </div>

          {/* Skills Section */}
          <div className="skills-section">
            <h2>Skills & Technologies</h2>
            <div className="skills-grid">
              {skills.map((category) => (
                <div key={category.category} className="skill-category card">
                  <h3>{category.category}</h3>
                  <div className="skills-list">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-page {
          padding: 5rem 1rem;
          background: linear-gradient(135deg, #f8fafc, #eef2ff);
        }

        .about-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .about-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-header p {
          color: #6b7280;
          font-size: 1rem;
        }

        .about-content {
          display: flex;
          flex-direction: column;
          gap: 4rem;
        }

        /* PROFILE CARD */
        .profile-section {
          display: flex;
          gap: 3rem;
          align-items: center;
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .profile-section:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 50px rgba(99, 102, 241, 0.2);
        }

        /* IMAGE STYLE */
        .profile-image {
          flex-shrink: 0;
        }

        .image-placeholder {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          padding: 6px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          box-shadow: 0 10px 30px rgba(99, 102, 241, 0.4);
          transition: transform 0.4s ease;
        }

        .image-placeholder:hover {
          transform: scale(1.05) rotate(2deg);
        }

        .image-placeholder img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid white;
        }

        /* TEXT SIDE */
        .profile-info h2 {
          font-size: 1.8rem;
          margin-bottom: 0.3rem;
          color: #111827;
        }

        .profile-info h3 {
          color: #6366f1;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .profile-info p {
          color: #4b5563;
          line-height: 1.7;
          margin-bottom: 0.8rem;
        }

        /* SKILLS SECTION */
        .skills-section h2 {
          text-align: center;
          margin-bottom: 2.5rem;
          font-size: 2rem;
          color: #111827;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .skill-category {
          background: white;
          padding: 2rem;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .skill-category:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15);
        }

        .skill-category h3 {
          margin-bottom: 1.2rem;
          color: #6366f1;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.7rem;
        }

        .skill-tag {
          background: #eef2ff;
          color: #4338ca;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.25s ease;
        }

        .skill-tag:hover {
          background: #6366f1;
          color: white;
          transform: scale(1.08);
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .profile-section {
            flex-direction: column;
            text-align: center;
            padding: 2rem;
          }

          .image-placeholder {
            width: 150px;
            height: 150px;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
