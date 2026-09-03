import { z } from "zod";

export const updateDocumentSchema = z.object({
  extractedData: z.record(z.any()).optional(),
  originalName: z.string().min(1).optional(),
});

export const processDocumentSchema = z.object({
  force: z.boolean().optional(),
});