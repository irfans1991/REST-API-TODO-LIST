import { Response } from "express";

export const success = (res: Response, data: any, message = "success") => {
  return res.status(200).json({
    success: true,
    message,
    data
  });
};

export const fail = (res: Response, message: string, code = 400) => {
  return res.status(code).json({
    success: false,
    message
  });
};