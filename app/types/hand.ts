import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export type Landmark = NormalizedLandmark;

export type Hand = [
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark,
  Landmark
];

export function isValidHand(hand: NormalizedLandmark[]): hand is Hand {
  return hand.length === 21;
}

export const HAND_LANDMARKS = {
  WRIST: 0,
  THUMB_TIP: 4,
  INDEX_TIP: 8,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  MIDDLE_TIP: 12,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  RING_TIP: 16,
  RING_MCP: 13,
  RING_PIP: 14,
  PINKY_TIP: 20,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
} as const;
