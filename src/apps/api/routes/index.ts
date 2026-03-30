import { Router, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { requestValidator } from '@api/validations/request-validator.js';
import { getEventsController } from './events/index.js';
import { getEventsRequestSchema } from './events/get-events.schema.js';

const router = Router();

router.get('/health', (_req, res: Response) => res.sendStatus(StatusCodes.OK));

router.get(
  '/search',
  requestValidator(getEventsRequestSchema),
  getEventsController
);

export default router;
