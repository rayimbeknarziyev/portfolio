"use client"

import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const ProjectsPage = () => {
  return (
    <div className="projects-page">
      <div className="container">
        <div className="projects-header">
          <h1>My Projects</h1>
          <p>Here are some of my recent works and projects</p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects-page {
          padding: 4rem 0;
        }
        
        .projects-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }
        
        .instructions {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          background-color: var(--surface);
        }
        
        .instructions h3 {
          color: var(--primary);
          margin-bottom: 1rem;
        }
        
        .instructions code {
          background-color: var(--border);
          padding: 0.2rem 0.4rem;
          border-radius: var(--radius-sm);
          font-family: monospace;
        }
        
        .instruction-steps {
          background-color: white;
          padding: 1rem;
          border-radius: var(--radius-md);
          border-left: 4px solid var(--primary);
          margin-top: 1rem;
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ProjectsPage;