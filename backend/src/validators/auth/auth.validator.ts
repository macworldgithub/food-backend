import { z } from "zod";

export const registerSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .transform((value) => value.toLowerCase().trim()),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),

  firstName: z
    .string()
    .min(1)
    .optional(),

  lastName: z
    .string()
    .min(1)
    .optional(),

  workspaceName: z
    .string()
    .min(2, "Workspace name is required"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .transform((value) => value.toLowerCase().trim()),

  password: z
    .string()
    .min(1, "Password is required"),
});