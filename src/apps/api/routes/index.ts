import { Router, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { requestValidator } from '@api/validations/request-validator.js';
import { getEventsController } from './events/index.js';
import { getEventsQuerySchema } from './events/get-events-controller.js';

const router = Router();

router.get('/health', (_req, res: Response) => res.sendStatus(StatusCodes.OK));

router.get(
  '/search',
  requestValidator(getEventsQuerySchema),
  getEventsController
);

export default router;
