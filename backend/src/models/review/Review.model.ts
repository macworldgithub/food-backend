import { Schema, model, Document } from "mongoose";

export interface IReview extends Document {
  workspaceId: Schema.Types.ObjectId;
  createdBy: Schema.Types.ObjectId;

  productName: string;
  productCategory: string;
  market: string;
  productContext: string;
  proposedClaim: string;
  channel: string;
  notes?: string;

  status: "draft" | "in_review" | "completed";

  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    productCategory: {
      type: String,
      required: true,
      trim: true,
    },

    market: {
      type: String,
      required: true,
      trim: true,
    },

    productContext: {
      type: String,
      required: true,
      trim: true,
    },

    proposedClaim: {
      type: String,
      required: true,
      trim: true,
    },

    channel: {
      type: String,
      required: true,
      trim: true,
    },

    notes: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["draft", "in_review", "completed"],
      default: "draft",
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

reviewSchema.index({
  workspaceId: 1,
  isDeleted: 1,
});

export const Review = model<IReview>(
  "Review",
  reviewSchema
);