import { retry } from '@shared/utils/retry.js';
import { wait } from '@shared/utils/wait.js';

jest.mock('@shared/utils/wait.js', () => ({
  wait: jest.fn(() => Promise.resolve())
}));

describe('retry', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('returns result when fn succeeds on first attempt', async () => {
    const fn = jest.fn().mockResolvedValue('ok');

    const result = await retry(fn);

    expect(result).toBe('ok');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('retries until fn succeeds', async () => {
    const fn = jest
      .fn()
      .mockRejectedValueOnce(new Error('fail 1'))
      .mockRejectedValueOnce(new Error('fail 2'))
      .mockResolvedValue('ok');

    const result = await retry(fn, { maxAttempts: 3 });

    expect(result).toBe('ok');
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it('throws after max attempts', async () => {
    const error = new Error('fail');

    const fn = jest.fn().mockRejectedValue(error);

    await expect(retry(fn, { maxAttempts: 3 })).rejects.toThrow(error);

    expect(fn).toHaveBeenCalledTimes(3);
  });

  it('does not retry when shouldRetry returns false', async () => {
    const error = new Error('fail');

    const fn = jest.fn().mockRejectedValue(error);

    await expect(
      retry(fn, {
        maxAttempts: 3,
        shouldRetry: () => false
      })
    ).rejects.toThrow(error);

    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('calls wait between retries', async () => {
    const fn = jest
      .fn()
      .mockRejectedValueOnce(new Error())
      .mockResolvedValue('ok');

    await retry(fn, { maxAttempts: 2 });

    expect(wait).toHaveBeenCalledTimes(1);
  });

  it('uses exponential backoff between retries', async () => {
    const randomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

    try {
      const fn = jest
        .fn()
        .mockRejectedValueOnce(new Error('a'))
        .mockRejectedValueOnce(new Error('b'))
        .mockResolvedValue('ok');

      await retry(fn, { maxAttempts: 4, delayMs: 100 });

      expect(wait).toHaveBeenNthCalledWith(1, 100);
      expect(wait).toHaveBeenNthCalledWith(2, 200);
      expect(wait).toHaveBeenCalledTimes(2);
    } finally {
      randomSpy.mockRestore();
    }
  });
});
