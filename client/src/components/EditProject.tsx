import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Project } from "../types/index.ts";
import { projectAPI } from "../services/api.ts";
import "./CreateProject.css";

export const EditProject: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("active");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProject = async () => {
      if (!id) return;
      try {
        setIsLoading(true);
        const data = await projectAPI.get(id);
        const project = data.project as Project;
        setName(project.name);
        setDescription(project.description);
        setStatus(project.status);
        setError("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load project");
      } finally {
        setIsLoading(false);
      }
    };

    loadProject();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Project name is required");
      return;
    }

    if (!id) {
      setError("Project ID is missing");
      return;
    }

    setIsSaving(true);

    try {
      await projectAPI.update(id, { name, description, status });
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update project");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  if (isLoading) {
    return <div className="loading-container">Loading project...</div>;
  }

  return (
    <div className="create-project-form">
      <h3>Edit Project</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isSaving}
          maxLength={100}
        />
        <textarea
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isSaving}
          rows={4}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={isSaving}
        >
          <option value="active">Active</option>
          <option value="on-hold">On Hold</option>
          <option value="completed">Completed</option>
        </select>
        <div className="form-buttons">
          <button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button type="button" onClick={handleCancel} disabled={isSaving}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
