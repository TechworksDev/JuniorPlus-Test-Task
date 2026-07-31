import type { Request, Response, NextFunction } from 'express';
import { AppError } from './errors.js';

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void {
  console.error(err); 

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Внутренняя ошибка сервера',
    },
  });
}
