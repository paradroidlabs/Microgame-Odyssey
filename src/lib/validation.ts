import { MetaState } from '../types';

/**
 * Validates if the provided data is a valid MetaState object.
 */
export function isValidMetaState(data: any): data is MetaState {
  if (!data || typeof data !== 'object') return false;

  const { credits, unlockedCards, equippedCosmetic, highestFloor, unlockedImages } = data;

  if (typeof credits !== 'number') return false;

  if (!Array.isArray(unlockedCards) || !unlockedCards.every(id => typeof id === 'string')) {
    return false;
  }

  if (equippedCosmetic !== null && typeof equippedCosmetic !== 'string') {
    return false;
  }

  if (typeof highestFloor !== 'number') return false;

  if (!Array.isArray(unlockedImages) || !unlockedImages.every(img => typeof img === 'string')) {
    return false;
  }

  return true;
}
