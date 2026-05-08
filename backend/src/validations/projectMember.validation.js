import { z } from "zod";

export const addMemberSchema = z.object({
  project_id: z.number(),

  user_id: z.number(),

  role: z.enum(["owner", "member"]).optional(),
});