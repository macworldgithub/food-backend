import mongoose from "mongoose";
import fs from "fs/promises";
import path from "path";

import { DocumentModel } from "../../models/document/document.model";
import { Review as ReviewModel } from "../../models/review/Review.model";


export class DocumentService {
  async uploadDocument(
    reviewId: string,
    workspaceId: string,
    userId: string,
    file: Express.Multer.File
  ) {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      throw new Error("Invalid review ID");
    }

    const review = await ReviewModel.findOne({
      _id: reviewId,
      workspaceId,
      isDeleted: false,
    });

    if (!review) {
      throw new Error("Review not found");
    }

    if (!file) {
      throw new Error("Document file is required");
    }

    const document = await DocumentModel.create({
      workspaceId,
      reviewId,
      uploadedBy: userId,

      originalName: file.originalname,
      fileName: file.filename,
      mimeType: file.mimetype,
      size: file.size,

      storageKey: file.path,

      status: "uploaded",

      isDeleted: false,
    });

    return document;
  }

  async getReviewDocuments(
    reviewId: string,
    workspaceId: string
  ) {
    const review = await ReviewModel.findOne({
      _id: reviewId,
      workspaceId,
      isDeleted: false,
    });

    if (!review) {
      throw new Error("Review not found");
    }

    return DocumentModel.find({
      reviewId,
      workspaceId,
      isDeleted: false,
    }).sort({
      createdAt: -1,
    });
  }

  async getDocumentById(
    documentId: string,
    workspaceId: string
  ) {
    const document = await DocumentModel.findOne({
      _id: documentId,
      workspaceId,
      isDeleted: false,
    });

    if (!document) {
      throw new Error("Document not found");
    }

    return document;
  }

  async updateDocument(
    documentId: string,
    workspaceId: string,
    data: {
      extractedData?: Record<string, any>;
      originalName?: string;
    }
  ) {
    const document = await DocumentModel.findOneAndUpdate(
      {
        _id: documentId,
        workspaceId,
        isDeleted: false,
      },
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!document) {
      throw new Error("Document not found");
    }

    return document;
  }

  async deleteDocument(
    documentId: string,
    workspaceId: string
  ) {
    const document = await DocumentModel.findOne({
      _id: documentId,
      workspaceId,
      isDeleted: false,
    });

    if (!document) {
      throw new Error("Document not found");
    }

    document.isDeleted = true;

    await document.save();

    return document;
  }

  async processDocument(
    documentId: string,
    workspaceId: string
  ) {
    const document = await DocumentModel.findOne({
      _id: documentId,
      workspaceId,
      isDeleted: false,
    });

    if (!document) {
      throw new Error("Document not found");
    }

    document.status = "processing";
    document.processingError = undefined;

    await document.save();

    try {
      /*
       * OCR / document parsing will be integrated here.
       *
       * For now we only verify that the file exists.
       */

      await fs.access(document.storageKey);

      /*
       * Temporary extracted data.
       * Replace this with actual OCR response later.
       */
      document.extractedData = {};

      document.status = "processed";

      await document.save();

      return document;
    } catch (error: any) {
      document.status = "failed";
      document.processingError =
        error?.message || "Document processing failed";

      await document.save();

      throw new Error("Document processing failed");
    }
  }
}

export const documentService = new DocumentService();