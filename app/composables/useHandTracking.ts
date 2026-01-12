import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import type { NormalizedLandmark } from "@mediapipe/tasks-vision";
export function useHandTracking() {
  const landmarks = ref<NormalizedLandmark[][] | null>(null);
  const isTracking = ref(false);

  let handLandmarker: HandLandmarker | null = null;
  let video: HTMLVideoElement | null = null;
  let animationFrameId: number | null = null;

  const TARGET_FPS = 15;
  const FRAME_INTERVAL = 1000 / TARGET_FPS;
  let lastFrameTime = 0;

  async function initModel() {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
    );

    handLandmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
        delegate: "GPU",
      },
      runningMode: "VIDEO",
      numHands: 1,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
  }

  async function startTracking(videoEl: HTMLVideoElement) {
    video = videoEl;

    if (!handLandmarker) {
      await initModel();
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 30, max: 30 },
      },
    });

    video.srcObject = stream;
    video.width = 640;
    video.height = 480;
    await video.play();

    isTracking.value = true;
    lastFrameTime = performance.now();

    const processFrame = (currentTime: number) => {
      if (!isTracking.value || !handLandmarker || !video) return;

      const deltaTime = currentTime - lastFrameTime;

      if (deltaTime >= FRAME_INTERVAL) {
        try {
          const startMs = performance.now();
          const results = handLandmarker.detectForVideo(video, startMs);

          if (results.landmarks && results.landmarks.length > 0) {
            landmarks.value = results.landmarks;
          } else if (landmarks.value !== null) {
            landmarks.value = null;
          }

          lastFrameTime = currentTime - (deltaTime % FRAME_INTERVAL);
        } catch (error) {
          console.error("Detection error:", error);
        }
      }

      animationFrameId = requestAnimationFrame(processFrame);
    };

    animationFrameId = requestAnimationFrame(processFrame);
  }

  function stopTracking() {
    isTracking.value = false;

    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    if (video?.srcObject) {
      const stream = video.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
    }

    landmarks.value = null;
  }

  onUnmounted(() => {
    stopTracking();
    handLandmarker?.close();
  });

  return {
    landmarks,
    isTracking,
    startTracking,
    stopTracking,
  };
}
