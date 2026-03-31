import { schedulerBuilder } from '@shared/infrastructure/scheduler/scheduler.js';
import { Logger } from '@shared/infrastructure/logger/logger.js';
import { mock, MockProxy } from 'jest-mock-extended';

describe('scheduler', () => {
  let logger: MockProxy<Logger>;

  function deferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (reason?: unknown) => void;

    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });

    return { promise, resolve, reject };
  }

  beforeEach(() => {
    jest.useFakeTimers();
    logger = mock<Logger>();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const createScheduler = (task: () => Promise<void>) =>
    schedulerBuilder({
      options: { intervalMs: 1000, task },
      logger
    });

  it('runs task once immediately on start', async () => {
    const task = jest.fn().mockResolvedValue(undefined);
    const scheduler = createScheduler(task);

    scheduler.start();
    await jest.advanceTimersByTimeAsync(0);

    expect(task).toHaveBeenCalledTimes(1);
    scheduler.stop();
  });

  it('runs task again after intervalMs', async () => {
    const task = jest.fn().mockResolvedValue(undefined);
    const scheduler = createScheduler(task);

    scheduler.start();
    await jest.advanceTimersByTimeAsync(0);
    expect(task).toHaveBeenCalledTimes(1);

    await jest.advanceTimersByTimeAsync(1000);
    expect(task).toHaveBeenCalledTimes(2);
    scheduler.stop();
  });

  it('does not start a second interval when start is called twice', async () => {
    const task = jest.fn().mockResolvedValue(undefined);
    const scheduler = createScheduler(task);

    scheduler.start();
    scheduler.start();
    await jest.advanceTimersByTimeAsync(0);
    await jest.advanceTimersByTimeAsync(1000);
    await jest.advanceTimersByTimeAsync(1000);

    expect(task).toHaveBeenCalledTimes(3);
    scheduler.stop();
  });

  it('stops scheduling after stop', async () => {
    const task = jest.fn().mockResolvedValue(undefined);
    const scheduler = createScheduler(task);

    scheduler.start();
    await jest.advanceTimersByTimeAsync(0);
    await jest.advanceTimersByTimeAsync(1000);
    scheduler.stop();
    await jest.advanceTimersByTimeAsync(10_000);

    expect(task).toHaveBeenCalledTimes(2);
  });

  it('does not overlap runs when task is still in flight', async () => {
    const inFlight = deferred<void>();
    const task = jest.fn().mockImplementation(() => inFlight.promise);

    const scheduler = createScheduler(task);

    scheduler.start();
    await jest.advanceTimersByTimeAsync(0);
    expect(task).toHaveBeenCalledTimes(1);

    await jest.advanceTimersByTimeAsync(1000);
    expect(task).toHaveBeenCalledTimes(1);

    inFlight.resolve();
    await jest.advanceTimersByTimeAsync(0);

    await jest.advanceTimersByTimeAsync(1000);
    expect(task).toHaveBeenCalledTimes(2);
    scheduler.stop();
  });
});
