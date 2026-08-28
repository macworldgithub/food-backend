import { NextFunction, Request, Response } from "express";
import { z } from "zod";

export const validateRequest = (schema: z.ZodTypeAny) => {
	return (req: Request, res: Response, next: NextFunction): void => {
		const result = schema.safeParse(req.body);

		if (!result.success) {
			res.status(400).json({
				success: false,
				message: "Validation failed",
				errors: result.error.flatten().fieldErrors,
			});
			return;
		}

		req.body = result.data;
		next();
	};
};
