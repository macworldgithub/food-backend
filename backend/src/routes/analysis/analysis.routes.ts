import { Router } from 'express';

import { authenticate } from '../../middleware/authenticate';
import { validateRequest } from '../../middleware/validateRequest';

import { updateAnalysisSchema } from '../../validators/analysis/analysis.validator';

import { analysisController } from '../../controllers/analysis/analysis.controller';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Analysis
 *   description: Compliance analysis APIs
 */

/**
 * @swagger
 * /reviews/{reviewId}/analysis:
 *   post:
 *     summary: Run analysis for a review
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Analysis completed
 */
router.post('/reviews/:reviewId/analysis', authenticate, analysisController.create);

/**
 * @swagger
 * /reviews/{reviewId}/analysis:
 *   get:
 *     summary: Get analysis history for a review
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analysis fetched
 */
router.get('/reviews/:reviewId/analysis', authenticate, analysisController.getReviewAnalysis);

/**
 * @swagger
 * /analysis/{id}:
 *   get:
 *     summary: Get analysis by ID
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analysis fetched
 */
router.get('/analysis/:id', authenticate, analysisController.getById);

/**
 * @swagger
 * /analysis/{id}:
 *   patch:
 *     summary: Update analysis result
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               result:
 *                 type: object
 *     responses:
 *       200:
 *         description: Analysis updated
 */
router.patch(
  '/analysis/:id',
  authenticate,
  validateRequest(updateAnalysisSchema),
  analysisController.update,
);

export default router;
