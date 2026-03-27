import { Router, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

const router = Router();

router.get('/health', (_req, res: Response) => res.sendStatus(StatusCodes.OK));

export default router;
