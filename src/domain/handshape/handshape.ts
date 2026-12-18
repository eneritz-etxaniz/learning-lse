import { FINGERS, WRIST, isFingerExtended, isThumbExtended, type Point } from '../fingers/fingers';

export type FingerName = 'thumb' | 'index' | 'middle' | 'ring' | 'pinky';

export type FingerState = 'extended' | 'folded';

// Where the palm looks: to the camera, to the signer's body,
// up, down, or to one side
export type PalmFacing = 'camera' | 'body' | 'up' | 'down' | 'side';

// Where the hand is in the image, split in three rows and three columns.
// Left and right are from the camera's point of view, not the signer's.
export type HandPosition = {
  vertical: 'top' | 'middle' | 'bottom';
  horizontal: 'left' | 'center' | 'right';
};

// How a hand must look for a sign.
// Palm and position are optional: leave them out when the sign does not care.
export type Handshape = {
  fingers: Record<FingerName, FingerState>;
  palm?: PalmFacing;
  position?: HandPosition;
};

// Wrist and the base of each finger except the thumb: together they mark the palm
const PALM_POINTS = [WRIST, 5, 9, 13, 17];

// Says which fingers of a detected hand are extended and which are folded
export function readFingers(hand: Point[]): Record<FingerName, FingerState> {
  const fingers: Record<FingerName, FingerState> = {
    thumb: isThumbExtended(hand) ? 'extended' : 'folded',
    index: 'folded',
    middle: 'folded',
    ring: 'folded',
    pinky: 'folded',
  };

  FINGERS.forEach((finger) => {
    if (isFingerExtended(hand[WRIST], hand[finger.middleJoint], hand[finger.tip])) {
      fingers[finger.name] = 'extended';
    }
  });

  return fingers;
}

// Says in which part of the image the palm is.
// MediaPipe gives x and y from 0 to 1, with y going down.
export function readPosition(hand: Point[]): HandPosition {
  const x = average(PALM_POINTS.map((i) => hand[i].x));
  const y = average(PALM_POINTS.map((i) => hand[i].y));

  return {
    vertical: y < 1 / 3 ? 'top' : y < 2 / 3 ? 'middle' : 'bottom',
    horizontal: x < 1 / 3 ? 'left' : x < 2 / 3 ? 'center' : 'right',
  };
}

function average(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
