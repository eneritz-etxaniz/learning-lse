import type { Point } from '../fingers/fingers';

// Pairs of hand points joined by a line, like the bones of the hand.
// Same order as the 21 points MediaPipe gives for each hand.
export const HAND_BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],         // thumb
  [0, 5], [5, 6], [6, 7], [7, 8],         // index
  [5, 9], [9, 10], [10, 11], [11, 12],    // middle
  [9, 13], [13, 14], [14, 15], [15, 16],  // ring
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20], // pinky and palm
];

export type Pixel = {
  x: number;
  y: number;
};

// MediaPipe gives x and y from 0 to 1. This turns them into
// pixels of an image with the given width and height.
export function toPixel(point: Point, width: number, height: number): Pixel {
  return { x: point.x * width, y: point.y * height };
}
