// Classic worker, so MediaPipe can load the matching classic WASM runtime.
async function load() {
  const bundle = await self.handBundle
  const { FilesetResolver, HandLandmarker } = await import(bundle ? bundle.module : './vision_bundle.mjs')
  const files = bundle ? bundle.files : await FilesetResolver.forVisionTasks(new URL('wasm', self.location.href).href)
  const tracker = await HandLandmarker.createFromOptions(files, {
    baseOptions: {
      modelAssetPath: bundle ? bundle.model : new URL('hand_landmarker.task', self.location.href).href,
      delegate: 'CPU'
    },
    runningMode: 'VIDEO',
    numHands: 1,
    minHandDetectionConfidence: 0.55,
    minHandPresenceConfidence: 0.52,
    minTrackingConfidence: 0.52
  })

  self.onmessage = ({ data: { image, time } }) => {
    try {
      const result = tracker.detectForVideo(image, time)
      self.postMessage({ landmarks: result.landmarks[0] ?? null })
    } finally {
      image.close()
    }
  }
  self.postMessage({ ready: true })
}
load().catch(error => self.postMessage({ error: error.message }))
