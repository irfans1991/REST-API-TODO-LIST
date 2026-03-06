import { Request, Response, NextFunction } from "express";
import { logger } from "../lib/logger";

export const errorLogger = (
 err: any,
 req: Request,
 res: Response,
 next: NextFunction
) => {

 logger.error({
  requestId: (req as any).requestId,
  message: err.message,
  stack: err.stack
 });

 res.status(500).json({
  message: "Internal Server Error"
 });

};