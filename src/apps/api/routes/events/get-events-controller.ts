import { NextFunction, Response } from 'express';
import { TypedRequestQuery } from '@custom-types/express/index.js';
import { BadRequest } from '@api/error/http-error.js';
import { FindEventsUseCase } from '@modules/events/application/find-events/find-events.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { toDTO } from './dto.js';
import { success } from '@api/response/api-response.js';
import { getEventsRequestSchema } from './get-events.schema.js';

type GetEventsRequest = TypedRequestQuery<typeof getEventsRequestSchema>;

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

      res.send(success({ events: events.map(toDTO) }));
    } catch (error) {
      if (error instanceof FieldValidationError) {
        next(BadRequest(error.message));
      } else {
        next(error);
      }
    }
  };
}
