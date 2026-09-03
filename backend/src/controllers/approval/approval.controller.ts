import { Response } from "express";
import { AuthenticatedRequest } from "../../middleware/authenticate";
import { approvalService } from "../../services/approval/approval.service";

export class ApprovalController {
  async create(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };
      const { assignedTo } = req.body;
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const approval = await approvalService.createApprovalRequest(
        reviewId,
        user.workspaceId,
        user.id,
        assignedTo
      );

      return res.status(201).json({
        success: true,
        message: "Approval request submitted successfully",
        data: approval,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getHistory(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const history = await approvalService.getApprovalHistory(
        reviewId,
        user.workspaceId
      );

      return res.status(200).json({
        success: true,
        message: "Approval history fetched successfully",
        data: history,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async decide(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params as { id: string };
      const { status, notes } = req.body;
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const approval = await approvalService.decideApproval(
        id,
        user.workspaceId,
        user.id,
        user.role,
        status,
        notes
      );

      return res.status(200).json({
        success: true,
        message: `Approval request ${status} successfully`,
        data: approval,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async addComment(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };
      const { comment, approvalId } = req.body;
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const newComment = await approvalService.addComment(
        reviewId,
        user.workspaceId,
        user.id,
        comment,
        approvalId
      );

      return res.status(201).json({
        success: true,
        message: "Comment added successfully",
        data: newComment,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getComments(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };
      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const comments = await approvalService.getComments(
        reviewId,
        user.workspaceId
      );

      return res.status(200).json({
        success: true,
        message: "Comments fetched successfully",
        data: comments,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export const approvalController = new ApprovalController();
