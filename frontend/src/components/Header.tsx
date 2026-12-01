// Main Header component.
import { NavLink } from 'react-router-dom'
import './Header.css'

export function Header() {
  return (
    <header className="header">
      <nav className="navbar" aria-label="Primary navigation">
        <NavLink className="brand" to="/home" aria-label="SignBridge home">
          <span className="brand-mark" aria-hidden="true">SB</span>
          <span>
            <strong>SignBridge</strong>
            <small>ISL Accessibility Platform</small>
          </span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/home" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/sign-to-text" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Sign to Text</NavLink>
          <NavLink to="/text-to-sign" className={({ isActive }) => isActive ? 'nav-link nav-coming active' : 'nav-link nav-coming'}>
            Text to Sign <span>Coming Soon</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
