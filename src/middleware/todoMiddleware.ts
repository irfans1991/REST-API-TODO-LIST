import { Request, Response, NextFunction } from "express";

export const todoValidation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      status: false,
      message: "Title required"
    });
  }

  next();
};