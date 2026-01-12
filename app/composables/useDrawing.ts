import { COLORS } from "@/constants/colors";
import { isIndexUp, isHandOpen, isVictory, isFist } from "@/utils/gestures";
import type { Hand } from "@/types/hand";

export function useDrawing() {
  const canvasDraw = ref<HTMLCanvasElement | null>(null);
  const canvasCursor = ref<HTMLCanvasElement | null>(null);

  let isErasing = false;
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;

  let colorIndex = 0;
  let currentColor: (typeof COLORS)[number] = COLORS[0];

  let fistStartTime: number | null = null;

  let lastVictoryTime = 0;
  const VICTORY_COOLDOWN = 800;
  let victoryActive = false;

  function processHand(hand: Hand) {
    if (!canvasDraw.value || !canvasCursor.value) return;

    const ctxDraw = canvasDraw.value.getContext("2d")!;
    const ctxCursor = canvasCursor.value.getContext("2d")!;

    if (!ctxDraw || !ctxCursor) return;

    const x = hand[8].x * canvasDraw.value.width;
    const y = hand[8].y * canvasDraw.value.height;

    ctxCursor.clearRect(
      0,
      0,
      canvasCursor.value.width,
      canvasCursor.value.height
    );

    if (isFist(hand)) {
      isDrawing = false;

      if (!fistStartTime) {
        fistStartTime = performance.now();
      } else {
        const held = performance.now() - fistStartTime;
        if (held > 2000) {
          ctxDraw.clearRect(
            0,
            0,
            canvasDraw.value.width,
            canvasDraw.value.height
          );
          fistStartTime = null;
        }
      }

      ctxCursor.strokeStyle = "#fff";
      ctxCursor.lineWidth = 3;
      ctxCursor.beginPath();
      ctxCursor.arc(x, y, 20, 0, Math.PI * 2);
      ctxCursor.stroke();

      return;
    } else {
      fistStartTime = null;
    }

    const now = performance.now();
    const victoryNow = isVictory(hand);

    if (
      victoryNow &&
      !victoryActive &&
      now - lastVictoryTime > VICTORY_COOLDOWN
    ) {
      colorIndex = (colorIndex + 1) % COLORS.length;
      currentColor = COLORS[colorIndex] as (typeof COLORS)[number];
      lastVictoryTime = now;
      victoryActive = true;
      isDrawing = false;
      return;
    }

    if (!victoryNow) {
      victoryActive = false;
    }

    if (isHandOpen(hand)) {
      if (!isErasing) {
        isErasing = true;
        lastX = x;
        lastY = y;
      } else {
        const distance = Math.sqrt((x - lastX) ** 2 + (y - lastY) ** 2);

        if (distance > 2) {
          ctxDraw.globalCompositeOperation = "destination-out";
          ctxDraw.lineWidth = 50;
          ctxDraw.lineCap = "round";
          ctxDraw.beginPath();
          ctxDraw.moveTo(lastX, lastY);
          ctxDraw.lineTo(x, y);
          ctxDraw.stroke();
          ctxDraw.globalCompositeOperation = "source-over";

          lastX = x;
          lastY = y;
        }
      }

      isDrawing = false;

      ctxCursor.strokeStyle = "#fff";
      ctxCursor.lineWidth = 2;
      ctxCursor.beginPath();
      ctxCursor.arc(x, y, 25, 0, Math.PI * 2);
      ctxCursor.stroke();

      return;
    } else {
      isErasing = false;
    }

    if (isIndexUp(hand)) {
      if (!isDrawing) {
        isDrawing = true;
        lastX = x;
        lastY = y;
      }

      ctxDraw.strokeStyle = currentColor.value;
      ctxDraw.lineWidth = 4;
      ctxDraw.lineCap = "round";

      ctxDraw.beginPath();
      ctxDraw.moveTo(lastX, lastY);
      ctxDraw.lineTo(x, y);
      ctxDraw.stroke();

      lastX = x;
      lastY = y;
    } else {
      isDrawing = false;
    }

    ctxCursor.fillStyle = currentColor.value;
    ctxCursor.beginPath();
    ctxCursor.arc(x, y, 10, 0, Math.PI * 2);
    ctxCursor.fill();
  }

  return {
    canvasDraw,
    canvasCursor,
    processHand,
  };
}
