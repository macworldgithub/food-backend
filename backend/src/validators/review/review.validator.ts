import { z } from "zod";

export const createReviewSchema = z.object({
  productName: z
    .string()
    .min(1, "Product name is required"),

  productCategory: z
    .string()
    .min(1, "Product category is required"),

  market: z
    .string()
    .min(1, "Market is required"),

  productContext: z
    .string()
    .min(1, "Product context is required"),

  proposedClaim: z
    .string()
    .min(1, "Proposed claim is required"),

  channel: z
    .string()
    .min(1, "Channel is required"),

  notes: z
    .string()
    .optional(),
});
export const updateReviewSchema = z.object({
  productName: z.string().min(1).optional(),

  productCategory: z.string().min(1).optional(),

  market: z.string().min(1).optional(),

  productContext: z.string().min(1).optional(),

  proposedClaim: z.string().min(1).optional(),

  channel: z.string().min(1).optional(),

  notes: z.string().optional(),

  status: z
    .enum(["draft", "in_review", "completed"])
    .optional(),
});