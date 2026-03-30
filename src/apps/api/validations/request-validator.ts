import { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';

export function requestValidator<Schema extends ZodType>(schema: Schema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      return next(result.error);
    }

    Object.defineProperty(req, 'query', {
      value: result.data,
      writable: true,
      enumerable: true,
      configurable: true
    });

    next();
  };
}
