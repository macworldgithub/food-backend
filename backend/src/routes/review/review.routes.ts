import { Router } from 'express';

import {
  createReview,
  deleteReview,
  getReviewById,
  getReviews,
  updateReview,
} from '../../controllers/review/review.controller';

import { authenticate } from '../../middleware/authenticate';

import { validateRequest } from '../../middleware/validateRequest';

import { createReviewSchema } from '../../validators/review/review.validator';

const router = Router();

/**
 * @swagger
 * /review:
 *   post:
 *     summary: Create a new review
 *     description: Create a new product review for compliance checking
 *     tags:
 *       - Reviews
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productName
 *               - productCategory
 *               - market
 *               - productContext
 *               - proposedClaim
 *               - channel
 *             properties:
 *               productName:
 *                 type: string
 *                 example: Organic Protein Bar
 *               productCategory:
 *                 type: string
 *                 example: Nutrition & Supplements
 *               market:
 *                 type: string
 *                 example: EU
 *               productContext:
 *                 type: string
 *                 example: Plant-based protein snack bar
 *               proposedClaim:
 *                 type: string
 *                 example: Contains 25g of plant-based protein
 *               channel:
 *                 type: string
 *                 example: E-commerce
 *               notes:
 *                 type: string
 *                 example: Customer inquiry about nutritional claims
 *     responses:
 *       201:
 *         description: Review created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Review created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     productName:
 *                       type: string
 *                     productCategory:
 *                       type: string
 *                     market:
 *                       type: string
 *                     productContext:
 *                       type: string
 *                     proposedClaim:
 *                       type: string
 *                     channel:
 *                       type: string
 *                     createdBy:
 *                       type: string
 *                     workspaceId:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized - Missing or invalid token
 */
router.post('/', authenticate, validateRequest(createReviewSchema), createReview);

/**
 * @swagger
 * /review:
 *   get:
 *     summary: Get all reviews
 *     description: Retrieve paginated list of reviews with optional filtering and search
 *     tags:
 *       - Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *           default: 10
 *         description: Number of reviews per page
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by product name, proposed claim, or category
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, in_review, completed]
 *         description: Filter by review status
 *       - in: query
 *         name: market
 *         schema:
 *           type: string
 *         description: Filter by market
 *     responses:
 *       200:
 *         description: Reviews retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Reviews fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     reviews:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           productName:
 *                             type: string
 *                           productCategory:
 *                             type: string
 *                           market:
 *                             type: string
 *                           status:
 *                             type: string
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         page:
 *                           type: number
 *                         limit:
 *                           type: number
 *                         total:
 *                           type: number
 *                         totalPages:
 *                           type: number
 *       401:
 *         description: Unauthorized - Missing or invalid token
 */
router.get('/', authenticate, getReviews);

/**
 * @swagger
 * /review/{id}:
 *   get:
 *     summary: Get review by ID
 *     description: Retrieve a specific review by its ID
 *     tags:
 *       - Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Review ID
 *     responses:
 *       200:
 *         description: Review retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Review fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     productName:
 *                       type: string
 *                     productCategory:
 *                       type: string
 *                     market:
 *                       type: string
 *                     productContext:
 *                       type: string
 *                     proposedClaim:
 *                       type: string
 *                     channel:
 *                       type: string
 *                     notes:
 *                       type: string
 *                     status:
 *                       type: string
 *                     createdBy:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       401:
 *         description: Unauthorized - Missing or invalid token
 *       404:
 *         description: Review not found
 */
router.get('/:id', authenticate, getReviewById);

/**
 * @swagger
 * /review/{id}:
 *   put:
 *     summary: Update review
 *     description: Update an existing review (all fields are optional)
 *     tags:
 *       - Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Review ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productName:
 *                 type: string
 *                 example: Organic Protein Bar
 *               productCategory:
 *                 type: string
 *                 example: Nutrition & Supplements
 *               market:
 *                 type: string
 *                 example: EU
 *               productContext:
 *                 type: string
 *                 example: Plant-based protein snack bar
 *               proposedClaim:
 *                 type: string
 *                 example: Contains 25g of plant-based protein
 *               channel:
 *                 type: string
 *                 example: E-commerce
 *               notes:
 *                 type: string
 *                 example: Updated notes
 *               status:
 *                 type: string
 *                 enum: [draft, in_review, completed]
 *                 example: in_review
 *     responses:
 *       200:
 *         description: Review updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Review updated successfully
 *                 data:
 *                   type: object
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized - Missing or invalid token
 *       404:
 *         description: Review not found
 */
router.put('/:id', authenticate, updateReview);

/**
 * @swagger
 * /review/{id}:
 *   delete:
 *     summary: Delete review
 *     description: Soft delete a review (marks as deleted, doesn't remove from database)
 *     tags:
 *       - Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Review ID
 *     responses:
 *       200:
 *         description: Review deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Review deleted successfully
 *       401:
 *         description: Unauthorized - Missing or invalid token
 *       404:
 *         description: Review not found
 */
router.delete('/:id', authenticate, deleteReview);
export default router;
