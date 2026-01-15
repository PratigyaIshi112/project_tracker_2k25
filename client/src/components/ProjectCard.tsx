import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../types/index.ts";
import { projectAPI } from "../services/api.ts";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
  onUpdated: () => void;
  onDeleted: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onUpdated,
  onDeleted,
}) => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editedName, setEditedName] = useState(project.name);
  const [editedDescription, setEditedDescription] = useState(
    project.description
  );
  const [editedStatus, setEditedStatus] = useState(project.status);
  const [error, setError] = useState("");

  const handleSave = async () => {
    try {
      setError("");
      await projectAPI.update(project._id, {
        name: editedName,
        description: editedDescription,
        status: editedStatus,
      });
      setIsEditing(false);
      onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update project");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    try {
      setError("");
      setIsDeleting(true);
      await projectAPI.delete(project._id);
      onDeleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete project");
      setIsDeleting(false);
    }
  };

  const handleCancel = () => {
    setEditedName(project.name);
    setEditedDescription(project.description);
    setEditedStatus(project.status);
    setIsEditing(false);
    setError("");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "status-active";
      case "completed":
        return "status-completed";
      case "on-hold":
        return "status-hold";
      default:
        return "";
    }
  };

  return (
    <div className="project-card">
      {error && <div className="error-message">{error}</div>}

      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Project name"
            maxLength={100}
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            placeholder="Project description"
            rows={3}
          />
          <select
            value={editedStatus}
            onChange={(e) => setEditedStatus(e.target.value)}
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On Hold</option>
          </select>
          <div className="edit-buttons">
            <button
              className="btn-save"
              onClick={handleSave}
              disabled={!editedName.trim()}
            >
              Save
            </button>
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="card-header">
            <h3>{project.name}</h3>
            <span className={`status-badge ${getStatusColor(project.status)}`}>
              {project.status}
            </span>
          </div>
          <p className="card-description">{project.description}</p>
          <div className="card-footer">
            <small>Created: {formatDate(project.createdAt)}</small>
          </div>
          <div className="card-actions">
            <button
              className="btn-edit"
              onClick={() => navigate(`/projects/${project._id}/edit`)}
              disabled={isDeleting}
            >
              Edit
            </button>
            <button
              className="btn-delete"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
