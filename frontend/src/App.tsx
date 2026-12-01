// Main application routes and shared shell.
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './components/Header'
import { HomePage } from './pages/HomePage'
import { SignToTextPage } from './pages/SignToTextPage'
import { TextToSignPage } from './pages/TextToSignPage'
import './App.css'

function App() {
  const location = useLocation()

  useEffect(() => {
    const titles: Record<string, string> = {
      '/home': 'SignBridge | Indian Sign Language Recognition',
      '/sign-to-text': 'Sign to Text | SignBridge',
      '/text-to-sign': 'Text to Sign | SignBridge',
    }
    document.title = titles[location.pathname] || 'SignBridge'
  }, [location.pathname])

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/sign-to-text" element={<SignToTextPage />} />
          <Route path="/text-to-sign" element={<TextToSignPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <span>SignBridge</span>
          <span>Real-Time ISL Alphabet Recognition</span>
          <a href="#privacy">Privacy</a>
        </div>
      </footer>
    </div>
  )
}

export default App
