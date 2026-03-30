import { findEvents } from '@modules/events/application/index.js';
import { getEventsControllerBuilder } from './get-events-controller.js';

export const getEventsController = getEventsControllerBuilder({
  findEvents
});
