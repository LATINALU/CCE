import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  _: Request,
  res: Response,
  ___: NextFunction
): void => {
  console.error('Error:', err);

  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
};
