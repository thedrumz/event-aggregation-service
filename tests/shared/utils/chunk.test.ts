import { chunk } from '@shared/utils/chunk.js';

describe('chunk', () => {
  it('splits array into chunks of the given size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('returns a single chunk when size >= array length', () => {
    expect(chunk([1, 2, 3], 5)).toEqual([[1, 2, 3]]);
  });

  it('returns empty array when input is empty', () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it('throws when size is 0', () => {
    expect(() => chunk([1], 0)).toThrow('Chunk size must be greater than 0');
  });

  it('throws when size is negative', () => {
    expect(() => chunk([1], -1)).toThrow('Chunk size must be greater than 0');
  });
});
