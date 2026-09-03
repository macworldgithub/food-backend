import mongoose, { Document, Schema } from "mongoose";

export interface IDocument extends Document {
  workspaceId: mongoose.Types.ObjectId;
  reviewId: mongoose.Types.ObjectId;
  uploadedBy: mongoose.Types.ObjectId;

  originalName: string;
  fileName: string;
  mimeType: string;
  size: number;

  storageKey: string;
  fileUrl?: string;

  status: "uploaded" | "processing" | "processed" | "failed";

  extractedData?: Record<string, any>;

  processingError?: string;

  isDeleted: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const documentSchema = new Schema<IDocument>(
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

    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    size: {
      type: Number,
      required: true,
    },

    storageKey: {
      type: String,
      required: true,
    },

    fileUrl: {
      type: String,
    },

    status: {
      type: String,
      enum: ["uploaded", "processing", "processed", "failed"],
      default: "uploaded",
      index: true,
    },

    extractedData: {
      type: Schema.Types.Mixed,
      default: null,
    },

    processingError: {
      type: String,
    },

    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const DocumentModel = mongoose.model<IDocument>(
  "Document",
  documentSchema
);