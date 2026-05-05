import { test, describe } from 'node:test';
import assert from 'node:assert';
import { mulberry32, stringToSeed, generateRunSeed } from './rng.ts';

describe('rng utility', () => {
  describe('mulberry32', () => {
    test('should be deterministic with the same seed', () => {
      const seed = 12345;
      const rng1 = mulberry32(seed);
      const rng2 = mulberry32(seed);

      for (let i = 0; i < 100; i++) {
        assert.strictEqual(rng1(), rng2());
      }
    });

    test('should produce different sequences for different seeds', () => {
      const rng1 = mulberry32(12345);
      const rng2 = mulberry32(54321);

      // It's technically possible but extremely unlikely for the first value to be identical
      assert.notStrictEqual(rng1(), rng2());
    });

    test('should return values in range [0, 1)', () => {
      const rng = mulberry32(Math.random() * 1000000);
      for (let i = 0; i < 1000; i++) {
        const val = rng();
        assert.ok(val >= 0 && val < 1, `Value ${val} out of range [0, 1)`);
      }
    });
  });

  describe('stringToSeed', () => {
    test('should consistently hash the same string to the same integer', () => {
      const str = 'test-seed-123';
      assert.strictEqual(stringToSeed(str), stringToSeed(str));
    });

    test('should produce different seeds for different strings', () => {
      assert.notStrictEqual(stringToSeed('apple'), stringToSeed('orange'));
    });

    test('should handle empty strings', () => {
      assert.ok(typeof stringToSeed('') === 'number');
    });
  });

  describe('generateRunSeed', () => {
    test('should match the format XXXX-XX', () => {
      const seed = generateRunSeed();
      assert.ok(/^[A-Z0-9]{4}-[A-Z0-9]{2}$/.test(seed), `Seed ${seed} does not match format XXXX-XX`);
    });

    test('should generate reasonably different seeds', () => {
      const seeds = new Set();
      for (let i = 0; i < 100; i++) {
        seeds.add(generateRunSeed());
      }
      // With 100 samples, the probability of collision for a 6-char [A-Z0-9] seed is negligible
      assert.strictEqual(seeds.size, 100);
    });
  });
});
