import { useState } from 'react'
import { Link } from 'react-router-dom'
import './HomePage.css'

const features = [
  { number: '01', title: 'Real-Time Hand Detection', text: 'MediaPipe identifies hand landmarks directly from a live webcam stream.' },
  { number: '02', title: 'ISL Alphabet Recognition', text: 'A trained classifier recognizes isolated static Indian Sign Language alphabet gestures.' },
  { number: '03', title: 'Text Conversion', text: 'Stable predictions are accumulated into readable text with practical editing controls.' },
  { number: '04', title: 'Speech Output', text: 'Browser text-to-speech converts recognized text into audible output.' },
]

export function HomePage() {
  const [letterImageAvailable, setLetterImageAvailable] = useState(true)

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Indian Sign Language accessibility</p>
            <h1>Bridge gestures and words, <span>in real time.</span></h1>
            <p className="hero-description">
              SignBridge transforms webcam gestures into Indian Sign Language alphabet text and
              speech, supporting clearer communication for isolated static fingerspelling.
            </p>
            <div className="hero-actions">
              <Link className="btn-primary" to="/sign-to-text">Get Started <span aria-hidden="true">→</span></Link>
              <a className="btn-secondary" href="#how-it-works">See how it works</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="SignBridge recognition preview">
            <div className="visual-header">
              <span><i /> Live recognition</span>
              <span>ISL · A–Z</span>
            </div>
            <div className="gesture-preview">
              <div className="isl-a-figure">
                {letterImageAvailable ? (
                  <img
                    src="/images/isl-letter-a.png"
                    alt="Indian Sign Language letter A hand gesture"
                    onError={() => setLetterImageAvailable(false)}
                  />
                ) : (
                  <div className="isl-image-placeholder" role="img" aria-label="ISL letter A image placeholder">
                    <strong>A</strong>
                    <span>ISL letter image</span>
                  </div>
                )}
              </div>
              <div className="recognition-result">
                <small>Detected Sign A</small>
                <strong>A</strong>
                <span>Recognition ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <p className="eyebrow">How SignBridge works</p>
          <h2>From gesture to speech in a focused pipeline</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section">
        <div className="project-card">
          <div>
            <p className="eyebrow">About the project</p>
            <h2>Purpose-built for accessible ISL fingerspelling</h2>
          </div>
          <p>
            SignBridge combines browser-based face analysis, server-side MediaPipe hand tracking,
            and a trained SVC model to provide isolated A–Z recognition. It is designed as a
            practical assistive communication prototype—not a replacement for continuous sign
            language interpretation.
          </p>
        </div>

        <div className="system-card">
          <p className="eyebrow">System information</p>
          <h2>Technology stack</h2>
          <div className="tech-grid">
            <div><strong>React + Vite</strong><span>Responsive interface</span></div>
            <div><strong>FastAPI</strong><span>REST and WebSocket services</span></div>
            <div><strong>MediaPipe</strong><span>126-point hand features</span></div>
            <div><strong>Scikit-learn SVC</strong><span>Static alphabet classification</span></div>
          </div>
        </div>
      </section>
    </div>
  )
}
