import { Logger } from './logger.js';

export const consoleLogger: Logger = {
  info: (message, meta) => console.log(message, JSON.stringify(meta, null, 2)),
  warn: (message, meta) => console.warn(message, JSON.stringify(meta, null, 2)),
  error: (message, meta) =>
    console.error(message, JSON.stringify(meta, null, 2))
};
