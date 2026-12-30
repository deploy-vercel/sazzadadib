// components/figures/noise.ts

/**
 * Repeatable noise between 0 and 1. Integer arithmetic only: Math.sin and friends may
 * differ in the last digits between Node and a browser, which breaks hydration.
 */
export function noise(n: number): number {
  let hash = Math.imul(Math.round(n * 64) ^ 0x5bd1e995, 0x27d4eb2d);
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

/** Roughly normal: the mean of several uniform values, centred on 0 */
export function gaussianNoise(n: number): number {
  let sum = 0;
  for (let k = 0; k < 6; k++) sum += noise(n * 6 + k * 17);
  return (sum / 6 - 0.5) * 3.6;
}
