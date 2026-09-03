import mongoose, { Document, Schema } from "mongoose";

export interface IApproval extends Document {
  workspaceId: mongoose.Types.ObjectId;
  reviewId: mongoose.Types.ObjectId;
  requestedBy: mongoose.Types.ObjectId;
  assignedTo: mongoose.Types.ObjectId;
  status: "pending" | "approved" | "rejected" | "changes_requested";
  decisionNotes?: string;
  decisionDate?: Date;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const approvalSchema = new Schema<IApproval>(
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
    requestedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "changes_requested"],
      default: "pending",
      index: true,
    },
    decisionNotes: {
      type: String,
      trim: true,
    },
    decisionDate: {
      type: Date,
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

approvalSchema.index({ reviewId: 1, isDeleted: 1 });

export const ApprovalModel = mongoose.model<IApproval>(
  "Approval",
  approvalSchema
);
