import { z } from 'zod';

export const createAnalysisSchema = z.object({
  reviewId: z.string().min(1, 'Review ID is required'),
});

export const updateAnalysisSchema = z.object({
  result: z
    .object({
      decision: z.enum(['compliant', 'non_compliant', 'needs_review']).optional(),

      summary: z.string().optional(),

      findings: z
        .array(
          z.object({
            field: z.string(),
            value: z.any(),
            status: z.enum(['pass', 'fail', 'warning']),
            reason: z.string(),
          }),
        )
        .optional(),
    })
    .optional(),
});
