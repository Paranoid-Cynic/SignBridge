import { useCallback, useEffect, useState } from 'react'
import { CameraPanel } from '../components/CameraPanel'
import { HumanAnalysisPanel } from '../components/HumanAnalysisPanel'
import { TranslationPanel } from '../components/TranslationPanel'
import { StatusBadge } from '../components/StatusBadge'
import { FaceAnalysisState } from '../hooks/useFaceAnalysis'
import { usePrediction } from '../hooks/usePrediction'
import { getHealth } from '../services/api'
import './SignToTextPage.css'

const INITIAL_FACE_STATE: FaceAnalysisState = {
  loading: false,
  error: null,
  faceDetected: false,
  faceCount: 0,
}

export function SignToTextPage() {
  const [isActive, setIsActive] = useState(false)
  const { prediction, wsStatus, sendFrame, connect, disconnect } = usePrediction()
  const [modelLoaded, setModelLoaded] = useState(false)
  const [devMode, setDevMode] = useState(true)
  const [faceState, setFaceState] = useState<FaceAnalysisState>(INITIAL_FACE_STATE)
  const [showFaceLandmarks, setShowFaceLandmarks] = useState(true)

  useEffect(() => {
    getHealth()
      .then((health) => setModelLoaded(health.model_loaded))
      .catch((error) => console.error('Health check failed:', error))
  }, [])

  useEffect(() => {
    if (isActive && wsStatus === 'disconnected') connect()
    if (!isActive && wsStatus === 'connected') disconnect()
  }, [isActive, wsStatus, connect, disconnect])

  const handleFrameCapture = useCallback(
    (frameBase64: string) => {
      if (wsStatus === 'connected') sendFrame(frameBase64, devMode)
    },
    [wsStatus, sendFrame, devMode]
  )

  return (
    <div className="translator-page">
      <div className="translator-heading">
        <div>
          <p className="eyebrow">Recognition workspace</p>
          <h1>Sign to Text</h1>
        </div>
        <StatusBadge wsStatus={wsStatus} />
      </div>

      <div className="translator-layout">
        <section className="camera-section">
          <CameraPanel
            onFrameCapture={handleFrameCapture}
            onActiveChange={setIsActive}
            onFaceStateChange={setFaceState}
            showFaceLandmarks={showFaceLandmarks}
          />
        </section>

        <aside className="analysis-section">
          <HumanAnalysisPanel
            faceState={faceState}
            showFaceLandmarks={showFaceLandmarks}
            onToggleFaceLandmarks={() => setShowFaceLandmarks((value) => !value)}
            prediction={prediction}
            modelLoaded={modelLoaded}
            devMode={devMode}
            onToggleDevMode={() => setDevMode((value) => !value)}
          />
        </aside>
      </div>

      <TranslationPanel prediction={prediction} />
    </div>
  )
}
