import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(3, "Project name required"),

  description: z.string().optional(),
});

export const updateProjectSchema = z.object({
  name: z.string().optional(),

  description: z.string().optional(),

  status: z.number().optional(),
});