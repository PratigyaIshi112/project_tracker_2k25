export interface User {
  id: string;
  email: string;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  ownerId: string;
  status: "active" | "completed" | "on-hold";
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ProjectsResponse {
  projects: Project[];
}

export interface ProjectResponse {
  project: Project;
}
