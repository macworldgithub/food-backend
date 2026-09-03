import { Router } from "express";
import { authenticate } from "../../middleware/authenticate";
import { authorize } from "../../middleware/authorize";
import { validateRequest } from "../../middleware/validateRequest";
import {
  createApprovalSchema,
  decideApprovalSchema,
  addCommentSchema,
} from "../../validators/approval/approval.validator";
import { approvalController } from "../../controllers/approval/approval.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Approvals
 *   description: Review approval workflow APIs
 */

/**
 * @swagger
 * /reviews/{reviewId}/approvals:
 *   post:
 *     summary: Submit a review for approval
 *     description: Submit an analyzed review to an assigned approver (Admin or Contributor)
 *     tags: [Approvals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the review
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - assignedTo
 *             properties:
 *               assignedTo:
 *                 type: string
 *                 description: User ID of assigned approver
 *                 example: 66d0a1b2c3d4e5f678901234
 *     responses:
 *       201:
 *         description: Approval request submitted successfully
 *       400:
 *         description: Validation error or analysis incomplete
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/reviews/:reviewId/approvals",
  authenticate,
  authorize("Admin", "Contributor"),
  validateRequest(createApprovalSchema),
  approvalController.create
);

/**
 * @swagger
 * /reviews/{reviewId}/approvals:
 *   get:
 *     summary: Get approval history for a review
 *     description: Retrieve all approval requests and decision history for a review
 *     tags: [Approvals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the review
 *     responses:
 *       200:
 *         description: Approval history fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/reviews/:reviewId/approvals",
  authenticate,
  approvalController.getHistory
);

/**
 * @swagger
 * /approvals/{id}/decide:
 *   post:
 *     summary: Approve, reject, or request changes
 *     description: Make an official decision on an approval request (Admin or Approver)
 *     tags: [Approvals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the approval request
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [approved, rejected, changes_requested]
 *                 example: approved
 *               notes:
 *                 type: string
 *                 example: Verified compliance citations and conditions.
 *     responses:
 *       200:
 *         description: Approval decision recorded successfully
 *       400:
 *         description: Validation error or invalid status
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 */
router.post(
  "/approvals/:id/decide",
  authenticate,
  authorize("Admin", "Approver"),
  validateRequest(decideApprovalSchema),
  approvalController.decide
);

/**
 * @swagger
 * /reviews/{reviewId}/comments:
 *   post:
 *     summary: Add a comment to a review
 *     description: Add a discussion or feedback comment to a review
 *     tags: [Approvals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the review
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - comment
 *             properties:
 *               comment:
 *                 type: string
 *                 example: Please double-check EFSA conditions for Vitamin C claims.
 *               approvalId:
 *                 type: string
 *                 example: 66d0a1b2c3d4e5f678905678
 *     responses:
 *       201:
 *         description: Comment added successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/reviews/:reviewId/comments",
  authenticate,
  validateRequest(addCommentSchema),
  approvalController.addComment
);

/**
 * @swagger
 * /reviews/{reviewId}/comments:
 *   get:
 *     summary: Get all comments for a review
 *     description: Retrieve all discussion comments for a review
 *     tags: [Approvals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the review
 *     responses:
 *       200:
 *         description: Comments fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/reviews/:reviewId/comments",
  authenticate,
  approvalController.getComments
);

export default router;
