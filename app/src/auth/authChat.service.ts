import { Request, Response, NextFunction } from 'express';

export const extractTokenChat = (
  req: Request,
  res: Response,
  next: NextFunction,
): any => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).json({
        error: 'Authentication Error',
        message: 'NoAuthenticationTokenProvided',
      });
    }

    const [bearer, token] = authHeader.split(' ');

    if (bearer !== 'Bearer' || !token) {
      return res.status(401).json({
        error: 'Authentication Error',
        message: 'Invalid authentication format',
      });
    }

    req.body.token = token;
    next();
  } catch (_error) {
    res.status(500).json({
      error: 'Internal Server Error',
      message:
        'An unexpected error occurred while processing the authentication',
    });
  }
};
