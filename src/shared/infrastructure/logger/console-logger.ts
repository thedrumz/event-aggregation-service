import { isNil } from '@shared/utils/type-checkers.js';
import { Logger } from './logger.js';

function formatMeta(meta?: unknown): string {
  return isNil(meta) ? '' : JSON.stringify(meta, null, 2);
}

export const consoleLogger: Logger = {
  info: (message, meta) => console.log(message, formatMeta(meta)),
  warn: (message, meta) => console.warn(message, formatMeta(meta)),
  error: (message, meta) => console.error(message, formatMeta(meta))
};
