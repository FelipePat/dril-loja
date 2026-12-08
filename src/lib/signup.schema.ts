import { z } from "zod";

export const signupSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(5)
    .max(254)
    .regex(/^[^@\s]+@[^@\s]+\.[^@\s]+$/),
  source: z.string().trim().min(1).max(40),
});
