import mongoose, { Document, Schema } from "mongoose";

export interface IApprovalComment extends Document {
  workspaceId: mongoose.Types.ObjectId;
  reviewId: mongoose.Types.ObjectId;
  approvalId?: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  comment: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const approvalCommentSchema = new Schema<IApprovalComment>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true,
    },
    reviewId: {
      type: Schema.Types.ObjectId,
      ref: "Review",
      required: true,
      index: true,
    },
    approvalId: {
      type: Schema.Types.ObjectId,
      ref: "Approval",
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

approvalCommentSchema.index({ reviewId: 1, isDeleted: 1 });

export const ApprovalCommentModel = mongoose.model<IApprovalComment>(
  "ApprovalComment",
  approvalCommentSchema
);
