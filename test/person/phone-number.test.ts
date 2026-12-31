import { describe, expect, spyOn, test } from 'bun:test';
import { dunna } from '@';

describe('dunna.person.phoneNumber', () => {
  test('defaults to a fictional number', () => {
    expect(dunna.person.phoneNumber()).toMatch(/^\+1 \(202\) 555-01\d{2}$/);
  });

  test('fills each placeholder and keeps leading zeros and punctuation', () => {
    const random = spyOn(Math, 'random')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.999);
    try {
      expect(dunna.person.phoneNumber({ format: '01-# (#)' })).toBe('01-0 (9)');
    } finally {
      random.mockRestore();
    }
  });

  test('leaves a format without placeholders unchanged', () => {
    const format = '+1 202 555 0100';
    expect(dunna.person.phoneNumber({ format })).toBe(format);
  });
});
