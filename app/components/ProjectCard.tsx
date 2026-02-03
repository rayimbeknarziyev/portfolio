"use client";

import Image from "next/image";
import { Project } from "../types";

interface Props {
  project: Project;
}

const ProjectCard = ({ project }: Props) => {
  return (
    <div className="project-card">
      <div className="image-wrapper">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="project-image"
        />
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="tech-stack">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.liveUrl} target="_blank">
            Live
          </a>
          <a href={project.githubUrl} target="_blank">
            GitHub
          </a>
        </div>
      </div>

      <style jsx>{`
        .project-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
        }

        .image-wrapper {
          position: relative;
          width: 100%;
          height: 220px;
          overflow: hidden;
        }

        .project-image {
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .project-card:hover .project-image {
          transform: scale(1.08);
        }

        .project-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        h3 {
          margin: 0;
          color: var(--primary);
        }

        p {
          color: var(--text-light);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-stack span {
          background: var(--surface);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.75rem;
          border: 1px solid var(--border);
        }

        .project-links {
          margin-top: auto;
          display: flex;
          gap: 1rem;
        }

        .project-links a {
          flex: 1;
          text-align: center;
          padding: 0.6rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
        }

        .project-links a:first-child {
          background: var(--primary);
          color: white;
        }

        .project-links a:last-child {
          border: 1px solid var(--primary);
          color: var(--primary);
        }

        .project-links a:hover {
          opacity: 0.85;
        }
      `}</style>
    </div>
  );
};

export default ProjectCard;
