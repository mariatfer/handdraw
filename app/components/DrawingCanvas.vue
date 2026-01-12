<script setup lang="ts">
import { useDrawing } from "@/composables/useDrawing";
import { ICONS } from "@/constants/icons";
import { isValidHand } from "@/types/hand";
import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

const props = defineProps<{
  landmarks: NormalizedLandmark[][] | null;
}>();

const { canvasDraw, canvasCursor, processHand } = useDrawing();

watch(
  () => props.landmarks,
  () => {
    if (!props.landmarks) return;
    const hand = props.landmarks[0];
    if (!hand) return;
    if (isValidHand(hand)) {
      processHand(hand);
    }
  }
);

onMounted(() => {
  const w = 640;
  const h = 480;

  if (canvasDraw.value) {
    canvasDraw.value.width = w;
    canvasDraw.value.height = h;
  }

  if (canvasCursor.value) {
    canvasCursor.value.width = w;
    canvasCursor.value.height = h;
  }
});
</script>

<template>
  <article class="canvas">
    <section class="canvas__instructions">
      <h3>Instructions</h3>
      <ul class="canvas__list">
        <li><Icon :name="ICONS.index" /> Draw</li>
        <li><Icon :name="ICONS.victory" /> Change color</li>
        <li><Icon :name="ICONS.hand" /> Erase</li>
        <li><Icon :name="ICONS.fist" /> Clear canvas</li>
      </ul>
    </section>
    <div class="canvas__wrapper">
      <canvas ref="canvasDraw" class="canvas__draw"></canvas>
      <canvas ref="canvasCursor"></canvas>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.canvas {
  @include flex(column, $gap: 1.5rem);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  @include responsive() {
    position: static;
  }

  &__wrapper {
    position: relative;
    width: 100%;
    flex: 1;
    min-height: 20.625rem;
  }

  &__draw {
    width: 100%;
    height: 100%;
    background: var(--c-graphite);
    background-image: linear-gradient(
        90deg,
        #1a202c 0.0625rem,
        transparent 0.0625rem
      ),
      linear-gradient(#1a202c 0.0625rem, transparent 0.0625rem);
    background-size: 1.25rem 1.25rem;
    border: 0.125rem solid var(--c-primary);
    border-radius: var(--s-border-radius);
    box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.15);
  }

  &__instructions {
    @include flex(column, flex-start, flex-start, $gap: 0.7rem);
    width: 100%;
  }

  &__list {
    @include flex(row, flex-start, flex-start, wrap, 2rem);
    letter-spacing: 0.0625rem;
    @include responsive() {
      @include flex(column, flex-start, flex-start, $gap: 0.7rem);
    }
  }
}
</style>
