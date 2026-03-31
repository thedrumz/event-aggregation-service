import { z } from 'zod';

export type GetEventsRequest = z.infer<typeof getEventsRequestSchema>;
export type GetEventsResponse = z.infer<typeof getEventsResponseSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;

export const getEventsRequestSchema = z.object({
  starts_at: z.coerce.date().optional(),
  ends_at: z.coerce.date().optional()
});

const eventResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  start_date: z.string(),
  start_time: z.string().nullable(),
  end_date: z.string().nullable(),
  end_time: z.string().nullable(),
  min_price: z.number().nullable(),
  max_price: z.number().nullable()
});

const eventListSchema = z.object({
  events: z.array(eventResponseSchema)
});

export const getEventsResponseSchema = z.object({
  data: eventListSchema,
  error: z.null()
});

export const errorResponseSchema = z.object({
  data: z.null(),
  error: z.object({
    code: z.string(),
    message: z.string().optional()
  })
});
