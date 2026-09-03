import mongoose from "mongoose";
import { ApprovalModel } from "../../models/approval/Approval.model";
import { ApprovalCommentModel } from "../../models/approval/ApprovalComment.model";
import { Review as ReviewModel } from "../../models/review/Review.model";
import { AnalysisModel } from "../../models/analysis/analysis.model";
import { User as UserModel } from "../../models/user/User.model";

export class ApprovalService {
  async createApprovalRequest(
    reviewId: string,
    workspaceId: string,
    requestedBy: string,
    assignedTo: string
  ) {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      throw new Error("Invalid review ID");
    }

    if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
      throw new Error("Invalid assigned user ID");
    }

    const review = await ReviewModel.findOne({
      _id: reviewId,
      workspaceId,
      isDeleted: false,
    });

    if (!review) {
      throw new Error("Review not found");
    }

    // Scope requirement: A review cannot be marked for approval until required analysis checks are complete
    const completedAnalysis = await AnalysisModel.findOne({
      reviewId,
      workspaceId,
      status: "completed",
      isDeleted: false,
    });

    if (!completedAnalysis) {
      throw new Error("Cannot submit for approval before compliance analysis is completed");
    }

    const assignedUser = await UserModel.findOne({
      _id: assignedTo,
      workspaceId,
      isActive: true,
    });

    if (!assignedUser) {
      throw new Error("Assigned user not found or inactive in this workspace");
    }

    const approval = await ApprovalModel.create({
      workspaceId,
      reviewId,
      requestedBy,
      assignedTo,
      status: "pending",
      isDeleted: false,
    });

    review.status = "in_review";
    await review.save();

    return approval;
  }

  async getApprovalHistory(reviewId: string, workspaceId: string) {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      throw new Error("Invalid review ID");
    }

    const approvals = await ApprovalModel.find({
      reviewId,
      workspaceId,
      isDeleted: false,
    })
      .populate("requestedBy", "name email role")
      .populate("assignedTo", "name email role")
      .sort({ createdAt: -1 });

    return approvals;
  }

  async decideApproval(
    approvalId: string,
    workspaceId: string,
    userId: string,
    userRole: string,
    status: "approved" | "rejected" | "changes_requested",
    notes?: string
  ) {
    if (!mongoose.Types.ObjectId.isValid(approvalId)) {
      throw new Error("Invalid approval ID");
    }

    const approval = await ApprovalModel.findOne({
      _id: approvalId,
      workspaceId,
      isDeleted: false,
    });

    if (!approval) {
      throw new Error("Approval request not found");
    }

    if (approval.status !== "pending") {
      throw new Error(`Approval has already been decided (${approval.status})`);
    }

    // Authorization check: Only Admin, Approver, or the assigned user can decide
    const isAssigned = approval.assignedTo.toString() === userId;
    const isAuthorizedRole = userRole === "Admin" || userRole === "Approver";

    if (!isAssigned && !isAuthorizedRole) {
      throw new Error("You are not authorized to make a decision on this approval request");
    }

    approval.status = status;
    approval.decisionNotes = notes;
    approval.decisionDate = new Date();
    await approval.save();

    // Update review status accordingly
    const review = await ReviewModel.findById(approval.reviewId);
    if (review) {
      if (status === "approved") {
        review.status = "completed";
      } else if (status === "rejected" || status === "changes_requested") {
        review.status = "draft";
      }
      await review.save();
    }

    return approval;
  }

  async addComment(
    reviewId: string,
    workspaceId: string,
    userId: string,
    comment: string,
    approvalId?: string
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

    const commentDoc = await ApprovalCommentModel.create({
      workspaceId,
      reviewId,
      approvalId: approvalId && mongoose.Types.ObjectId.isValid(approvalId) ? approvalId : undefined,
      userId,
      comment,
      isDeleted: false,
    });

    return commentDoc;
  }

  async getComments(reviewId: string, workspaceId: string) {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
      throw new Error("Invalid review ID");
    }

    const comments = await ApprovalCommentModel.find({
      reviewId,
      workspaceId,
      isDeleted: false,
    })
      .populate("userId", "name email role")
      .sort({ createdAt: 1 });

    return comments;
  }
}

export const approvalService = new ApprovalService();
