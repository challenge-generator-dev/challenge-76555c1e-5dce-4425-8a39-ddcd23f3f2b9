import { NextFunction, Request, Response } from 'express';

import { ProductError } from '../../domain/product-errors';

interface ErrorBody {
  error: {
    code: string;
    message: string;
  };
}

const INTERNAL_ERROR_BODY: ErrorBody = {
  error: {
    code: 'PERSISTENCE_ERROR',
    message: 'Ocurrió un error interno al procesar la solicitud.',
  },
};

function resolveStatus(error: ProductError): number {
  const status = error.httpStatus ?? error.statusCode;
  return typeof status === 'number' && status >= 400 && status <= 599
    ? status
    : 500;
}

function logServerError(error: unknown, req: Request): void {
  const detail = error instanceof Error ? error.stack ?? error.message : error;
  console.error(
    `[products] ${req.method} ${req.originalUrl} respondió 500`,
    detail,
  );
}

export function productErrorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ProductError) {
    const status = resolveStatus(error);

    if (status >= 500) {
      logServerError(error, req);
    }

    res.status(status).json(error.toResponse());
    return;
  }

  logServerError(error, req);
  res.status(500).json(INTERNAL_ERROR_BODY);
}

export function notFoundHandler(req: Request, res: Response): void {
  const body: ErrorBody = {
    error: {
      code: 'PRODUCT_NOT_FOUND',
      message: `La ruta ${req.method} ${req.originalUrl} no existe.`,
    },
  };

  res.status(404).json(body);
}

export const errorHandler = productErrorHandler;

export default productErrorHandler;