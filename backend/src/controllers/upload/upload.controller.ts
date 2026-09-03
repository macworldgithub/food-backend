import { Response } from 'express';

import { AuthenticatedRequest } from '../../middleware/authenticate';
import { documentService } from '../../services/upload/upload.service';

export class DocumentController {
  async upload(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Document file is required',
        });
      }

      const document = await documentService.uploadDocument(
        reviewId,
        user.workspaceId,
        user.id,
        req.file,
      );

      return res.status(201).json({
        success: true,
        message: 'Document uploaded successfully',
        data: document,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getReviewDocuments(req: AuthenticatedRequest, res: Response) {
    try {
      const { reviewId } = req.params as { reviewId: string };

      const user = req.user;
                                                                                                                                                                                                                                                                                                                                                
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });;
      }

      const documents = await documentService.getReviewDocuments(reviewId, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Documents fetched successfully',
        data: documents,
      });
    } catch (error: any) {
      return res.status(400).json({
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

      const document = await documentService.getDocumentById(id, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Document fetched successfully',
        data: document,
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

      const document = await documentService.updateDocument(id, user.workspaceId, req.body);

      return res.status(200).json({
        success: true,
        message: 'Document updated successfully',
        data: document,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  async delete(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params as { id: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      await documentService.deleteDocument(id, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Document deleted successfully',
      });
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  async process(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params as { id: string };

      const user = req.user;

      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized',
        });
      }

      const document = await documentService.processDocument(id, user.workspaceId);

      return res.status(200).json({
        success: true,
        message: 'Document processed successfully',
        data: document,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export const documentController = new DocumentController();
