<script setup lang="ts">
import { useHandTracking } from "@/composables/useHandTracking";

const { landmarks, isTracking, startTracking, stopTracking } =
  useHandTracking();
</script>

<template>
  <VideoTracking
    :landmarks="landmarks"
    :isTracking="isTracking"
    :startTracking="startTracking"
    :stopTracking="stopTracking"
  />
  <DrawingCanvas :landmarks="landmarks" />
</template>