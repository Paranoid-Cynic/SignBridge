// Camera utilities for webcam access and frame capture.

export class CameraService {
  private stream: MediaStream | null = null
  private video: HTMLVideoElement | null = null
  private lastError: string | null = null

  async requestAccess(): Promise<boolean> {
    try {
      this.lastError = null
      if (!navigator.mediaDevices?.getUserMedia) {
        this.lastError = 'This browser does not support webcam access'
        return false
      }
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      })
      return true
    } catch (error) {
      console.error('Camera access error:', error)
      if (error instanceof DOMException) {
        if (error.name === 'NotAllowedError' || error.name === 'SecurityError') {
          this.lastError = 'Camera permission denied. Enable camera access in browser settings.'
        } else if (error.name === 'NotFoundError') {
          this.lastError = 'No webcam was found on this device.'
        } else if (error.name === 'NotReadableError') {
          this.lastError = 'The webcam is unavailable or in use by another application.'
        } else {
          this.lastError = `Camera access failed: ${error.message}`
        }
      } else {
        this.lastError = 'Camera access failed'
      }
      return false
    }
  }

  attachToVideo(videoElement: HTMLVideoElement): void {
    this.video = videoElement
    if (this.stream) {
      videoElement.srcObject = this.stream
      void videoElement.play().catch((error) => {
        console.error('Unable to start webcam preview:', error)
      })
    }
  }

  getFrame(canvas: HTMLCanvasElement): string | null {
    if (!this.video) return null

    try {
      const ctx = canvas.getContext('2d')
      if (!ctx) return null
      if (this.video.readyState < 2 || this.video.videoWidth === 0 || this.video.videoHeight === 0) {
        return null
      }

      canvas.width = this.video.videoWidth
      canvas.height = this.video.videoHeight
      ctx.drawImage(this.video, 0, 0)

      return canvas.toDataURL('image/jpeg', 0.8).split(',')[1] // Return base64
    } catch (error) {
      console.error('Failed to capture frame:', error)
      return null
    }
  }

  stop(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop())
      this.stream = null
    }
    if (this.video) {
      this.video.srcObject = null
    }
  }

  isActive(): boolean {
    return this.stream !== null && this.stream.active
  }

  getLastError(): string | null {
    return this.lastError
  }
}

export const cameraService = new CameraService()
