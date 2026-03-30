import type { z } from 'zod';
import { Request } from 'express';

export type TypedRequestQuery<T extends z.ZodType> = Request<
  object,
  object,
  object,
  z.output<T>
>;
