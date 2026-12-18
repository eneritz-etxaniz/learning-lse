import { describe, it, expect } from 'vitest';
import type { Point } from '../fingers/fingers';
import { readFingers, readPosition } from './handshape';

// Test helper: a hand with every point in the same place
function createHand(x = 0, y = 0): Point[] {
  return Array.from({ length: 21 }, () => ({ x, y, z: 0 }));
}

// Test helper: puts the middle joint and tip of a finger,
// with the tip far (extended) or close (folded) to the wrist
function placeFinger(hand: Point[], middleJoint: number, tip: number, extended: boolean) {
  hand[middleJoint] = { x: 0, y: 5, z: 0 };
  hand[tip] = { x: 0, y: extended ? 10 : 2, z: 0 };
}

describe('readFingers', () => {
  it('says which fingers are extended and which are folded', () => {
    const hand = createHand();
    placeFinger(hand, 6, 8, true);    // index
    placeFinger(hand, 10, 12, true);  // middle
    placeFinger(hand, 14, 16, false); // ring
    placeFinger(hand, 18, 20, false); // pinky
    // Thumb folded: tip closer to the pinky base than its middle joint
    hand[3] = { x: 5, y: 0, z: 0 };
    hand[4] = { x: 2, y: 0, z: 0 };

    expect(readFingers(hand)).toEqual({
      thumb: 'folded',
      index: 'extended',
      middle: 'extended',
      ring: 'folded',
      pinky: 'folded',
    });
  });

  it('says the thumb is extended when its tip is far from the pinky base', () => {
    const hand = createHand();
    hand[3] = { x: 5, y: 0, z: 0 };
    hand[4] = { x: 10, y: 0, z: 0 };

    expect(readFingers(hand).thumb).toBe('extended');
  });
});

describe('readPosition', () => {
  it('finds a hand in the top left of the image', () => {
    expect(readPosition(createHand(0.1, 0.1))).toEqual({ vertical: 'top', horizontal: 'left' });
  });

  it('finds a hand in the middle of the image', () => {
    expect(readPosition(createHand(0.5, 0.5))).toEqual({ vertical: 'middle', horizontal: 'center' });
  });

  it('finds a hand in the bottom right of the image', () => {
    expect(readPosition(createHand(0.9, 0.9))).toEqual({ vertical: 'bottom', horizontal: 'right' });
  });

  it('uses the middle of the palm, not the fingertips', () => {
    const hand = createHand(0.5, 0.8);
    // Fingertips up high do not move the hand out of the bottom row
    [4, 8, 12, 16, 20].forEach((tip) => {
      hand[tip] = { x: 0.5, y: 0.1, z: 0 };
    });

    expect(readPosition(hand).vertical).toBe('bottom');
  });
});
