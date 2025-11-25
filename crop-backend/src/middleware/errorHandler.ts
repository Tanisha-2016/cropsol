


import { Request, Response, NextFunction } from "express";
export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("ERROR:", err);

  return res.status(err.statusCode || 500).json({
    success: false,
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
    data: err.data || []
  });
};
