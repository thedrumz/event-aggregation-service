import { NextFunction, Response } from 'express';
import { z } from 'zod';
import { TypedRequestQuery } from '@custom-types/express/index.js';
import { BadRequest } from '@api/error/http-error.js';
import { FindEventsUseCase } from '@modules/events/application/find-events/find-events.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { toDTO } from './dto.js';
import { success } from '@api/response/api-response.js';

export const getEventsQuerySchema = z.object({
  starts_at: z.coerce.date().optional(),
  ends_at: z.coerce.date().optional()
});

type GetEventsRequest = TypedRequestQuery<typeof getEventsQuerySchema>;

export function getEventsControllerBuilder({
  findEvents
}: {
  findEvents: FindEventsUseCase;
}) {
  return async function getEventsController(
    req: GetEventsRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const events = await findEvents({
        startsAt: req.query.starts_at,
        endsAt: req.query.ends_at
      });

      res.send(success(events.map(toDTO)));
    } catch (error) {
      if (error instanceof FieldValidationError) {
        next(BadRequest(error.message));
      } else {
        next(error);
      }
    }
  };
}
