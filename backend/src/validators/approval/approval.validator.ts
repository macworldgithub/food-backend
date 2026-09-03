import { z } from "zod";

export const createApprovalSchema = z.object({
  assignedTo: z.string().min(1, "Assigned user ID is required"),
  notes: z.string().optional(),
});

export const decideApprovalSchema = z.object({
  status: z.enum(["approved", "rejected", "changes_requested"], {
    errorMap: () => ({
      message: "Status must be 'approved', 'rejected', or 'changes_requested'",
    }),
  }),
  notes: z.string().optional(),
});

export const addCommentSchema = z.object({
  comment: z.string().min(1, "Comment text is required"),
  approvalId: z.string().optional(),
});
