import { Request, Response } from "express";
import * as projectService from "../services/projectService";

export const createProject = async (req: Request, res: Response) => {
  const ownerId = req.user?.id;
  if (!ownerId) return res.status(401).json({ message: "Unauthorized" });

  try {
    const project = await projectService.createProject(ownerId, req.body);
    return res.status(201).json({ project });
  } catch (err: any) {
    return res.status(400).json({ message: err?.message || "Unable to create project" });
  }
};

export const listProjects = async (req: Request, res: Response) => {
  const ownerId = req.user?.id;
  if (!ownerId) return res.status(401).json({ message: "Unauthorized" });

  const projects = await projectService.listProjects(ownerId);
  return res.status(200).json({ projects });
};

export const getProject = async (req: Request, res: Response) => {
  const ownerId = req.user?.id;
  if (!ownerId) return res.status(401).json({ message: "Unauthorized" });

  const { id } = req.params as { id: string };
  const project = await projectService.getProject(ownerId, id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  return res.status(200).json({ project });
};

export const updateProject = async (req: Request, res: Response) => {
  const ownerId = req.user?.id;
  if (!ownerId) return res.status(401).json({ message: "Unauthorized" });

  const { id } = req.params as { id: string };
  const updated = await projectService.updateProject(ownerId, id, req.body);
  if (!updated) return res.status(404).json({ message: "Project not found or not owned by user" });
  return res.status(200).json({ project: updated });
};

export const deleteProject = async (req: Request, res: Response) => {
  const ownerId = req.user?.id;
  if (!ownerId) return res.status(401).json({ message: "Unauthorized" });

  const { id } = req.params as { id: string };
  const deleted = await projectService.deleteProject(ownerId, id);
  if (!deleted) return res.status(404).json({ message: "Project not found or not owned by user" });
  return res.status(200).json({ message: "Project deleted successfully" });
};
