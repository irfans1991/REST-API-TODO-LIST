import { Request, Response, NextFunction } from "express";
import { logger } from "../lib/logger";

export const requestLogger = (
 req: Request,
 res: Response,
 next: NextFunction
) => {

 const start = Date.now();

 res.on("finish", () => {

  const duration = Date.now() - start;

  logger.info({
   requestId: (req as any).requestId,
   method: req.method,
   url: req.originalUrl,
   status: res.statusCode,
   duration: duration + "ms"
  });

 });

 next();
};