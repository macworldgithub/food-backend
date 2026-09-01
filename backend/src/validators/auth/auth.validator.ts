import { z } from "zod";

const userRoleSchema = z.enum(["Admin", "Contributor", "Reviewer", "Approver"]);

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

  role: userRoleSchema.optional().default("Admin"),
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

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .transform((value) => value.toLowerCase().trim()),
});

export const resetPasswordSchema = z.object({
  token: z
    .string()
    .min(1, "Reset token is required"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),
});

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current password is required"),

  newPassword: z
    .string()
    .min(8, "New password must contain at least 8 characters"),
});