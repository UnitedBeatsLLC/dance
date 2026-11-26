// DANCE camera feed: MediaPipe PoseLandmarker -> our joint pose map -> zones.
// The landmark conversion is pure and Node-tested; the browser loader is a
// defensive dynamic import (CDN + model file) that degrades to mirror mode
// with a clear status message when offline or blocked - never a blank screen.
export const LANDMARK_INDEX = {
  nose: 0, leftShoulder: 11, rightShoulder: 12, leftElbow: 13, rightElbow: 14,
  leftWrist: 15, rightWrist: 16, leftHip: 23, rightHip: 24,
  leftKnee: 25, rightKnee: 26, leftAnkle: 27, rightAnkle: 28,
};

// MediaPipe landmarks: [{x, y, z, visibility}, ...] (33 points, normalized).
export function landmarksToPose(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 29) return null;
  const pose = {};
  for (const [joint, idx] of Object.entries(LANDMARK_INDEX)) {
    const lm = landmarks[idx];
    if (!lm || typeof lm.x !== 'number' || typeof lm.y !== 'number') return null;
    pose[joint] = [lm.x, lm.y];
  }
  return pose;
}

export function personsToPoses(personsLandmarks) {
  return (personsLandmarks || []).map(landmarksToPose).filter(Boolean);
}

export const MEDIAPIPE_CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/dist/vision_bundle.mjs';
export const POSE_MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

// Browser-only: load PoseLandmarker and pump video frames into onPersons(poses).
// Returns { stop() }. Throws with a readable reason when the CDN/model/camera
// is unavailable so the UI can say exactly what happened and stay in mirror mode.
export async function startPoseFeed(videoEl, onPersons, { onStatus = () => {} } = {}) {
  onStatus('loading MediaPipe runtime...');
  let vision;
  try {
    vision = await import(/* @vite-ignore */ MEDIAPIPE_CDN);
  } catch (e) {
    throw new Error(`MediaPipe CDN unreachable (${e.message}) - mirror mode still works`);
  }
  onStatus('loading pose model...');
  const fileset = await vision.FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
  const landmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
    baseOptions: { modelAssetPath: POSE_MODEL_URL },
    runningMode: 'VIDEO',
    numPoses: 4,
  });
  onStatus('camera starting...');
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
  videoEl.srcObject = stream;
  await videoEl.play();
  onStatus('pose tracking live');
  let stopped = false, lastTs = -1;
  const loop = () => {
    if (stopped) return;
    const ts = performance.now();
    if (videoEl.readyState >= 2 && ts !== lastTs) {
      lastTs = ts;
      try {
        const res = landmarker.detectForVideo(videoEl, ts);
        if (res?.landmarks?.length) onPersons(personsToPoses(res.landmarks));
      } catch { /* single-frame failures are ignorable; the loop continues */ }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return {
    stop() {
      stopped = true;
      stream.getTracks().forEach(t => t.stop());
      try { landmarker.close(); } catch { /* already closed */ }
    },
  };
}
