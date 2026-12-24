import type { PieceCount, SceneId } from '../types/print';
import {
  HOLIDAY_STAGE_SCENE,
  WOODLAND_FOREST_SCENE,
  type CollageSceneDef,
  type CutoutPiece,
} from './scenesHolidayAndWoodland';
import {
  SPACE_ADVENTURE_SCENE,
  UNDER_THE_SEA_SCENE,
} from './scenesOceanAndSpace';

export type { CollageSceneDef, CutoutPiece };

export const SCENE_LIST: CollageSceneDef[] = [
  HOLIDAY_STAGE_SCENE,
  WOODLAND_FOREST_SCENE,
  UNDER_THE_SEA_SCENE,
  SPACE_ADVENTURE_SCENE,
];

export const SCENES_BY_ID: Record<SceneId, CollageSceneDef> = {
  'holiday-stage': HOLIDAY_STAGE_SCENE,
  'woodland-forest': WOODLAND_FOREST_SCENE,
  'under-the-sea': UNDER_THE_SEA_SCENE,
  'space-adventure': SPACE_ADVENTURE_SCENE,
};

/**
 * Curated derangements (no piece sits directly beneath its own matching silhouette)
 * so shuffling always creates a genuine visual-matching challenge.
 */
const DERANGEMENTS: Record<PieceCount, number[][]> = {
  3: [
    [1, 2, 0],
    [2, 0, 1],
  ],
  4: [
    [2, 0, 3, 1],
    [1, 3, 0, 2],
    [3, 2, 1, 0],
    [1, 0, 3, 2],
  ],
  5: [
    [2, 4, 0, 1, 3],
    [3, 0, 4, 2, 1],
    [1, 3, 4, 0, 2],
    [4, 2, 1, 3, 0],
    [2, 3, 1, 4, 0],
  ],
};

export function getCutoutOrder(
  count: PieceCount,
  shuffle: boolean,
  seed: number
): number[] {
  if (!shuffle) {
    return Array.from({ length: count }, (_, idx) => idx);
  }
  const pool = DERANGEMENTS[count];
  const safeIndex = ((Math.floor(seed) % pool.length) + pool.length) % pool.length;
  return pool[safeIndex];
}
