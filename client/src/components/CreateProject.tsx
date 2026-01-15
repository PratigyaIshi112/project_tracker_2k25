import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { projectAPI } from "../services/api.ts";
import "./CreateProject.css";

interface CreateProjectProps {
  onProjectCreated?: (name: string, description: string) => Promise<void>;
}

export const CreateProject: React.FC<CreateProjectProps> = ({
  onProjectCreated,
}) => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Project name is required");
      return;
    }

    setIsLoading(true);

    try {
      if (onProjectCreated) {
        await onProjectCreated(name, description);
      } else {
        await projectAPI.create(name, description);
        navigate("/");
      }
      setName("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-project-form">
      <h3>Create New Project</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isLoading}
          maxLength={100}
        />
        <textarea
          placeholder="Project description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
          rows={4}
        />
        <div className="form-buttons">
          <button type="submit" disabled={isLoading || !name.trim()}>
            {isLoading ? "Creating..." : "Create Project"}
          </button>
          {!onProjectCreated && (
            <button type="button" onClick={() => navigate("/")} disabled={isLoading}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

