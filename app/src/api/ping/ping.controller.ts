import { Request, Response } from 'express';

export const ping = (req: Request, res: Response): void => {
  try {
    res.status(200).json({
      success: true,
      message: 'Hello active classroom CHAT',
      date: new Date(),
      url: req.url,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
};
