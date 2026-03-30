import { Nullable } from '@shared/utils/nullable.js';
import { isNil } from '@shared/utils/type-checkers.js';

export interface SchedulerOptions {
  intervalMs: number;
  task: () => Promise<void>;
}

export function schedulerBuilder(options: SchedulerOptions) {
  let running = false;
  let intervalId: Nullable<NodeJS.Timeout> = null;

  return {
    start() {
      if (!isNil(intervalId)) {
        return;
      }

      intervalId = setInterval(async () => {
        if (running) return;

        running = true;

        try {
          await options.task();
        } catch (error) {
          console.error('Scheduled task failed', error);
        } finally {
          running = false;
        }
      }, options.intervalMs);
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
