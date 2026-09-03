import mongoose, { Document, Schema } from "mongoose";

export interface IAnalysis extends Document {
  workspaceId: mongoose.Types.ObjectId;
  reviewId: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;

  status: "pending" | "processing" | "completed" | "failed";

  result?: {
    decision?: "compliant" | "non_compliant" | "needs_review";

    summary?: string;

    findings?: Array<{
      field: string;
      value: any;
      status: "pass" | "fail" | "warning";
      reason: string;
    }>;
  };

  error?: string;

  createdAt: Date;
  updatedAt: Date;
}

const analysisSchema = new Schema<IAnalysis>(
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

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "processing",
        "completed",
        "failed",
      ],
      default: "pending",
    },

    result: {
      type: Schema.Types.Mixed,
      default: null,
    },

    error: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const AnalysisModel =
  mongoose.model<IAnalysis>(
    "Analysis",
    analysisSchema
  );