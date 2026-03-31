import { Nullable } from '@shared/utils/nullable.js';
import { isNil } from '@shared/utils/type-checkers.js';
import { Logger } from '../logger/logger.js';

export interface SchedulerOptions {
  intervalMs: number;
  task: () => Promise<void>;
}

export function schedulerBuilder({
  options,
  logger
}: {
  options: SchedulerOptions;
  logger: Logger;
}) {
  let running = false;
  let intervalId: Nullable<NodeJS.Timeout> = null;

  async function run(): Promise<void> {
    if (running) return;

    running = true;

    try {
      await options.task();
    } catch (error) {
      logger.error('Scheduled task failed', { error });
    } finally {
      running = false;
    }
  }

  return {
    start() {
      if (!isNil(intervalId)) {
        return;
      }

      intervalId = setInterval(() => {
        void run();
      }, options.intervalMs);

      void run();
    },

    stop() {
      if (isNil(intervalId)) {
        return;
      }

      clearInterval(intervalId);
      intervalId = null;
    }
  };
}
