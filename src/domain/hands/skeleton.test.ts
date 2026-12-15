import { describe, it, expect } from 'vitest';
import { HandLandmarker } from '@mediapipe/tasks-vision';
import { HAND_BONES, toPixel } from './skeleton';

describe('HAND_BONES', () => {
  it('joins the same points as MediaPipe', () => {
    const fromMediaPipe = HandLandmarker.HAND_CONNECTIONS.map(
      (bone) => [bone.start, bone.end]
    );
    expect(HAND_BONES).toEqual(fromMediaPipe);
  });

  it('uses all 21 points of the hand', () => {
    const used = new Set(HAND_BONES.flat());
    expect(used.size).toBe(21);
  });
});

describe('toPixel', () => {
  it('turns values from 0 to 1 into pixels', () => {
    expect(toPixel({ x: 0.5, y: 0.25, z: 0 }, 640, 480)).toEqual({ x: 320, y: 120 });
  });

  it('keeps the top left corner at 0', () => {
    expect(toPixel({ x: 0, y: 0, z: 0.3 }, 640, 480)).toEqual({ x: 0, y: 0 });
  });
});
