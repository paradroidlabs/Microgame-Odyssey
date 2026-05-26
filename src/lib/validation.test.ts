import { describe, it } from 'node:test';
import assert from 'node:assert';
import { isValidMetaState } from './validation.ts';

describe('isValidMetaState', () => {
  it('should return true for valid meta state', () => {
    const valid = {
      credits: 100,
      unlockedCards: ['strike', 'defend'],
      equippedCosmetic: 'shiny',
      highestFloor: 5,
      unlockedImages: ['img1.png']
    };
    assert.strictEqual(isValidMetaState(valid), true);
  });

  it('should return true for valid meta state with null equippedCosmetic', () => {
    const valid = {
      credits: 0,
      unlockedCards: [],
      equippedCosmetic: null,
      highestFloor: 0,
      unlockedImages: []
    };
    assert.strictEqual(isValidMetaState(valid), true);
  });

  it('should return false for missing fields', () => {
    const invalid = {
      credits: 100,
      unlockedCards: ['strike']
      // missing highestFloor, etc.
    };
    assert.strictEqual(isValidMetaState(invalid), false);
  });

  it('should return false for incorrect types', () => {
    const invalid = {
      credits: '100', // string instead of number
      unlockedCards: ['strike'],
      equippedCosmetic: null,
      highestFloor: 5,
      unlockedImages: []
    };
    assert.strictEqual(isValidMetaState(invalid), false);
  });

  it('should return false for non-string arrays', () => {
    const invalid = {
      credits: 100,
      unlockedCards: [1, 2, 3], // numbers instead of strings
      equippedCosmetic: null,
      highestFloor: 5,
      unlockedImages: []
    };
    assert.strictEqual(isValidMetaState(invalid), false);
  });

  it('should return false for non-object input', () => {
    assert.strictEqual(isValidMetaState(null), false);
    assert.strictEqual(isValidMetaState(undefined), false);
    assert.strictEqual(isValidMetaState(123), false);
    assert.strictEqual(isValidMetaState('string'), false);
  });
});
