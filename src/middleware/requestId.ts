import { Request, Response, NextFunction } from "express";
import { v4 as uuid } from "uuid";

export const requestId = (
 req: Request,
 res: Response,
 next: NextFunction
) => {

 const id = uuid();

 (req as any).requestId = id;

 res.setHeader("X-Request-Id", id);

 next();
};