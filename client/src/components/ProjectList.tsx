import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../types/index.ts";
import { projectAPI } from "../services/api.ts";
import { ProjectCard } from "./ProjectCard.tsx";
import "./ProjectList.css";

export const ProjectList: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = async () => {
    try {
      setIsLoading(true);
      const data = await projectAPI.list();
      setProjects(data.projects);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleProjectUpdated = () => {
    loadProjects();
  };

  const handleProjectDeleted = () => {
    loadProjects();
  };

  if (isLoading) {
    return <div className="loading">Loading projects...</div>;
  }

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h2>Your Projects</h2>
        <button
          className="btn-primary"
          onClick={() => navigate("/projects/new")}
        >
          New Project
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Create your first project!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onUpdated={handleProjectUpdated}
              onDeleted={handleProjectDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
};

