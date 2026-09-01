import { Request, Response, NextFunction } from 'express';
import * as reviewService from '../../services/review/review.service';
import { AuthenticatedRequest } from '../../middleware/authenticate';

export const createReview = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const review = await reviewService.createReview(req.body, req.user.id, req.user.workspaceId);

    return res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: review,
    });
  } catch (error) {
    return next(error);
  }
};

export const getReviews = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const result = await reviewService.getReviews(req.user.workspaceId, req.query);

    return res.status(200).json({
      success: true,
      message: 'Reviews fetched successfully',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
};

export const getReviewById = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const review = await reviewService.getReviewById(String(req.params.id), req.user.workspaceId);

    return res.status(200).json({
      success: true,
      message: 'Review fetched successfully',
      data: review,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateReview = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const review = await reviewService.updateReview(String(req.params.id), req.user.workspaceId, req.body);

    return res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      data: review,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteReview = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    await reviewService.deleteReview(String(req.params.id), req.user.workspaceId);

    return res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
};
