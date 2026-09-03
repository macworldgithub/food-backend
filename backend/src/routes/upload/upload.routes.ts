import { Router } from "express";

import { authenticate } from "../../middleware/authenticate";
import { validateRequest } from "../../middleware/validateRequest";

import { uploadDocument } from "../../middleware/multerUpload";

import {
  updateDocumentSchema,
} from "../../validators/upload/upload.validator";

import {
  documentController,
} from "../../controllers/upload/upload.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Documents
 *   description: Review document upload and processing APIs
 */

/**
 * @swagger
 * /reviews/{reviewId}/documents:
 *   post:
 *     summary: Upload a document to a review
 *     tags: [Documents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reviewId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Document uploaded successfully
 */
router.post(
  "/reviews/:reviewId/documents",
  authenticate,
  uploadDocument.single("file"),
  documentController.upload
);

/**
 * @swagger
 * /reviews/{reviewId}/documents:
 *   get:
 *     summary: Get documents for a review
 *     tags: [Documents]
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
 *         description: Documents fetched successfully
 */
router.get(
  "/reviews/:reviewId/documents",
  authenticate,
  documentController.getReviewDocuments
);

/**
 * @swagger
 * /documents/{id}:
 *   get:
 *     summary: Get document by ID
 *     tags: [Documents]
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
 *         description: Document fetched successfully
 */
router.get(
  "/documents/:id",
  authenticate,
  documentController.getById
);

/**
 * @swagger
 * /documents/{id}:
 *   patch:
 *     summary: Update extracted document data
 *     tags: [Documents]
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
 *               originalName:
 *                 type: string
 *               extractedData:
 *                 type: object
 *     responses:
 *       200:
 *         description: Document updated successfully
 */
router.patch(
  "/documents/:id",
  authenticate,
  validateRequest(updateDocumentSchema),
  documentController.update
);

/**
 * @swagger
 * /documents/{id}:
 *   delete:
 *     summary: Delete a document
 *     tags: [Documents]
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
 *         description: Document deleted successfully
 */
router.delete(
  "/documents/:id",
  authenticate,
  documentController.delete
);

/**
 * @swagger
 * /documents/{id}/process:
 *   post:
 *     summary: Process a document
 *     tags: [Documents]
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
 *         description: Document processed successfully
 */
router.post(
  "/documents/:id/process",
  authenticate,
  documentController.process
);

export default router;