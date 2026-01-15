import { Project, ProjectDocument } from "../models/Project";

export const createProject = async (
  ownerId: string,
  data: Pick<ProjectDocument, "name" | "description" | "status">
): Promise<ProjectDocument> => {
  return Project.create({ ...data, ownerId: ownerId });
};

export const listProjects = async (ownerId: string): Promise<ProjectDocument[]> => {
  return Project.find({ ownerId: ownerId }).sort({ createdAt: -1 });
};

export const getProject = async (
  ownerId: string,
  projectId: string
): Promise<ProjectDocument | null> => {
  return Project.findOne({ _id: projectId, ownerId: ownerId });
};

export const updateProject = async (
  ownerId: string,
  projectId: string,
  data: Partial<Pick<ProjectDocument, "name" | "description" | "status">>
): Promise<ProjectDocument | null> => {
  return Project.findOneAndUpdate({ _id: projectId, ownerId: ownerId }, data, {
    new: true,
  });
};

export const deleteProject = async (
  ownerId: string,
  projectId: string
): Promise<ProjectDocument | null> => {
  return Project.findOneAndDelete({ _id: projectId, ownerId: ownerId });
};
