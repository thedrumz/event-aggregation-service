import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { error as apiError } from '../response/api-response.js';
import {
  BadRequest,
  InternalServerError,
  NotFound,
  isHttpError,
  type HttpError
} from './http-error.js';

export function notFoundHandler(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  next(NotFound(`Cannot ${req.method} ${req.path}`));
}

export function zodErrorHandler(
  err: unknown,
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (err instanceof ZodError) {
    const firstIssue = err.issues[0];
    const field = String(firstIssue.path.join('.'));

    next(
      BadRequest(
        `${field}: ${firstIssue.message.replace('Invalid input: ', '')}`
      )
    );
    return;
  }

  next(err);
}

export function serverErrorHandler(
  error: unknown,
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (isHttpError(error)) {
    next(error);
    return;
  }
  if (error instanceof SyntaxError) {
    next(BadRequest('Invalid JSON'));
    return;
  }
  next(InternalServerError());
}

export function errorStatusHandler(
  error: HttpError,
  _req: Request,
  res: Response,
  next: NextFunction
): void {
  res.status(error.statusCode);
  next(error);
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- Express error-handler arity
  _next: NextFunction
): void {
  res.json(apiError(err.code, err.message));
}
