import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string().min(3),

  description: z.string().optional(),

  project_id: z.number(),

  assigned_to: z.number().optional(),

  status: z.number().optional(),

  priority: z.number().optional(),

  due_date: z.string().optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().optional(),

  description: z.string().optional(),

  assigned_to: z.number().optional(),

  status: z.number().optional(),

  priority: z.number().optional(),

  due_date: z.string().optional(),
});
