import { z } from "zod";

export const projectStatusEnum = z.enum(["active", "completed", "on-hold"]);

export const createProjectSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  status: projectStatusEnum.optional().default("active"),
});

export const updateProjectSchema = createProjectSchema.partial();
