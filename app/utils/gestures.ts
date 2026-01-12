import type { Hand } from "@/types/hand";

export function isIndexUp(hand: Hand): boolean {
  const indexUp = hand[8].y < hand[6].y;
  const middleUp = hand[12].y < hand[10].y;
  const ringUp = hand[16].y < hand[14].y;
  const pinkyUp = hand[20].y < hand[18].y;

  return indexUp && !middleUp && !ringUp && !pinkyUp;
}

export function isHandOpen(hand: Hand): boolean {
  const indexUp = hand[8].y < hand[6].y;
  const middleUp = hand[12].y < hand[10].y;
  const ringUp = hand[16].y < hand[14].y;
  const pinkyUp = hand[20].y < hand[18].y;

  return indexUp && middleUp && ringUp && pinkyUp;
}

export function isVictory(hand: Hand): boolean {
  const indexUp = hand[8].y < hand[6].y - 0.02;
  const middleUp = hand[12].y < hand[10].y - 0.02;

  const ringDown = hand[16].y > hand[14].y + 0.02;
  const pinkyDown = hand[20].y > hand[18].y + 0.02;

  const spread = Math.abs(hand[8].x - hand[12].x) > 0.05;

  return indexUp && middleUp && ringDown && pinkyDown && spread;
}

export function isFist(hand: Hand): boolean {
  const wristY = hand[0].y;

  const indexClosed = hand[8].y > hand[6].y;
  const middleClosed = hand[12].y > hand[10].y;
  const ringClosed = hand[16].y > hand[14].y;
  const pinkyClosed = hand[20].y > hand[18].y;

  const thumbClosed = Math.abs(hand[4].x - hand[9].x) < 0.08;

  const fingersNearWrist =
    hand[8].y - wristY < 0.15 &&
    hand[12].y - wristY < 0.15 &&
    hand[16].y - wristY < 0.15 &&
    hand[20].y - wristY < 0.15;

  return (
    indexClosed &&
    middleClosed &&
    ringClosed &&
    pinkyClosed &&
    thumbClosed &&
    fingersNearWrist
  );
}
