import { Link } from 'react-router-dom'
import './TextToSignPage.css'

export function TextToSignPage() {
  return (
    <section className="coming-soon-page">
      <div className="coming-soon-card">
        <span className="coming-badge">Coming Soon</span>
        <h1>Text to Sign</h1>
        <p>
          This feature is not implemented yet. SignBridge will not create sign-language output
          until a validated text-to-sign model or animation system is available.
        </p>
        <Link className="btn-primary" to="/sign-to-text">Open Sign to Text</Link>
      </div>
    </section>
  )
}
