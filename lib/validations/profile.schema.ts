// lib/validations/profile.schema.ts
import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  travelStyle: z.string().optional(),
  bio: z.string().max(500, "Bio too long").optional(),
});