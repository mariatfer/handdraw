<script setup lang="ts">
import { isValidHand, type Hand, type Landmark } from "@/types/hand";
import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

const props = defineProps<{
  landmarks: NormalizedLandmark[][] | null;
  isTracking: boolean;
  startTracking: (video: HTMLVideoElement) => Promise<void>;
  stopTracking: () => void;
}>();

const videoRef = ref<HTMLVideoElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const isLoading = ref(false);

async function toggleTracking() {
  if (props.isTracking) {
    props.stopTracking();
  } else {
    if (!videoRef.value) return;

    isLoading.value = true;
    try {
      await props.startTracking(videoRef.value);
    } catch (error) {
      console.error("Tracking error:", error);
      alert("Camera error");
    } finally {
      isLoading.value = false;
    }
  }
}

watch(
  () => props.landmarks,
  (landmarks) => {
    if (!canvasRef.value || !videoRef.value) return;

    const canvas = canvasRef.value;
    const video = videoRef.value;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    if (!landmarks || landmarks.length === 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const rawHand = landmarks[0];
    if (!rawHand || !isValidHand(rawHand)) return;

    const hand: Hand = rawHand;
    if (!hand) return;

    ctx.fillStyle = "#00ff00";
    hand.forEach((landmark) => {
      const x = landmark.x * canvas.width;
      const y = landmark.y * canvas.height;

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.fill();
    });

    const connections: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [0, 9],
      [9, 10],
      [10, 11],
      [11, 12],
      [0, 13],
      [13, 14],
      [14, 15],
      [15, 16],
      [0, 17],
      [17, 18],
      [18, 19],
      [19, 20],
      [5, 9],
      [9, 13],
      [13, 17],
    ];

    ctx.strokeStyle = "#00ff00";
    ctx.shadowBlur = 4;
    ctx.lineWidth = 2;

    connections.forEach(([start, end]) => {
      const startPoint = hand[start];
      const endPoint = hand[end];

      if (!startPoint || !endPoint) return;

      ctx.beginPath();
      ctx.moveTo(startPoint.x * canvas.width, startPoint.y * canvas.height);
      ctx.lineTo(endPoint.x * canvas.width, endPoint.y * canvas.height);
      ctx.stroke();
    });

    const indexTip = hand[8];
    ctx.fillStyle = "#ff0000";
    ctx.beginPath();
    ctx.arc(
      indexTip.x * canvas.width,
      indexTip.y * canvas.height,
      8,
      0,
      2 * Math.PI
    );
    ctx.fill();
  }
);

onUnmounted(() => {
  if (props.isTracking) {
    props.stopTracking();
  }
});
</script>

<template>
  <article class="hand-tracking">
    <button @click="toggleTracking" :disabled="isLoading">
      {{ isTracking ? "Stop" : "Start" }} Tracking
    </button>
    <section class="hand-tracking__video">
      <video ref="videoRef" autoplay playsinline></video>
      <canvas ref="canvasRef"></canvas>
    </section>
  </article>
</template>

<style lang="scss" scoped>
.hand-tracking {
  @include flex(column, $gap: 0.5rem);
  position: absolute;
  bottom: 0;
  left: 0;
  max-width: 25rem;
  width: 100%;
  z-index: 10;

  @include responsive() {
    margin: 2rem 0;
    max-width: none;
    position: static;
    flex-direction: column-reverse;
  }

  &__video {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 2;
    background: color-mix(in srgb, var(--c-graphite) 80%, transparent);
    border-radius: var(--s-border-radius);
    border: 0.125rem solid var(--c-secondary);
    box-shadow: 0 0.25rem 0.75rem #1a202c;
    overflow: hidden;
  }
}
</style>
