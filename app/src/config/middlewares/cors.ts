import { Request, Response, NextFunction } from 'express';

export const corsMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const originalJson = res.json;
  res.json = function (body) {
    return originalJson.call(this, body);
  };

  next();
};
