

import { Response } from "express";
export const sendResponse = ( res: Response, success: boolean, message: string, data = {}, statusCode = 200) => {
  return res.status(statusCode).json({
    success,
    message,
    data,
    statusCode,
  });
};

export const sendError = (res: Response, message: string, statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data: {},
    statusCode,
  });
};

