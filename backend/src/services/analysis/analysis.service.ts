import mongoose from 'mongoose';

import { AnalysisModel } from '../../models/analysis/analysis.model';
import { Review as ReviewModel } from '../../models/review/Review.model';
import { DocumentModel } from '../../models/document/document.model';

export class AnalysisService {
  async createAnalysis(reviewId: string, workspaceId: string, userId: string) {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      throw new Error('Invalid review ID');
    }

    // 1. Check review
    const review = await ReviewModel.findOne({
      _id: reviewId,
      workspaceId,
      isDeleted: false,
    });

    if (!review) {
      throw new Error('Review not found');
    }

    // 2. Get processed documents
    const documents = await DocumentModel.find({
      reviewId,
      workspaceId,
      isDeleted: false,
      status: 'processed',
    });

    if (!documents.length) {
      throw new Error('No processed documents available for analysis');
    }

    // 3. Create analysis
    const analysis = await AnalysisModel.create({
      workspaceId,
      reviewId,
      createdBy: userId,
      status: 'processing',
    });

    try {
      /*
       * Regulatory analysis will be implemented here.
       *
       * For now we collect the extracted information.
       */

      const extractedData = documents.map((document) => document.extractedData);

      // Temporary result
      const result = {
        decision: 'needs_review' as const,

        summary: 'Analysis infrastructure is ready. Regulatory rules have not yet been configured.',

        findings: [],

        sourceData: extractedData,
      };

      analysis.status = 'completed';
      analysis.result = result;

      await analysis.save();

      return analysis;
    } catch (error: any) {
      analysis.status = 'failed';

      analysis.error = error?.message || 'Analysis failed';

      await analysis.save();

      throw new Error('Analysis failed');
    }
  }

  async getReviewAnalysis(reviewId: string, workspaceId: string) {
    const review = await ReviewModel.findOne({
      _id: reviewId,
      workspaceId,
      isDeleted: false,
    });

    if (!review) {
      throw new Error('Review not found');
    }

    return AnalysisModel.find({
      reviewId,
      workspaceId,
    }).sort({
      createdAt: -1,
    });
  }

  async getAnalysisById(analysisId: string, workspaceId: string) {
    const analysis = await AnalysisModel.findOne({
      _id: analysisId,
      workspaceId,
    });

    if (!analysis) {
      throw new Error('Analysis not found');
    }

    return analysis;
  }

  async updateAnalysis(analysisId: string, workspaceId: string, data: any) {
    const analysis = await AnalysisModel.findOneAndUpdate(
      {
        _id: analysisId,
        workspaceId,
      },
      {
        $set: data,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!analysis) {
      throw new Error('Analysis not found');
    }

    return analysis;
  }
}

export const analysisService = new AnalysisService();
