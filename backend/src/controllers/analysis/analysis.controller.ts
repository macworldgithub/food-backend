import { Response } from 'express';

import { AuthenticatedRequest } from '../../middleware/authenticate';
import { analysisService } from '../../services/analysis/analysis.service';

export class AnalysisController {
  async create(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      const analysis = await analysisService.createAnalysis(
        reviewId,
        user.workspaceId,
        user.id,
      );

      return res.status(201).json({
        success: true,
        message: 'Analysis completed successfully',
        data: analysis,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getReviewAnalysis(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      const analysis = await analysisService.getReviewAnalysis(reviewId, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Analysis fetched successfully',
        data: analysis,
      });
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getById(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params as { id: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      const analysis = await analysisService.getAnalysisById(id, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Analysis fetched successfully',
        data: analysis,
      });
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  async update(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params as { id: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      const analysis = await analysisService.updateAnalysis(id, user.workspaceId, req.body);

      return res.status(200).json({
        success: true,
        message: 'Analysis updated successfully',
        data: analysis,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export const analysisController = new AnalysisController();
