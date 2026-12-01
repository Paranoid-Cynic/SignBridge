// Tests for Header component.
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Header } from './Header'
import { MemoryRouter } from 'react-router-dom'

describe('Header', () => {
  it('renders title', () => {
    render(<MemoryRouter><Header /></MemoryRouter>)
    expect(screen.getByText('SignBridge')).toBeDefined()
  })

  it('renders subtitle', () => {
    render(<MemoryRouter><Header /></MemoryRouter>)
    expect(screen.getByText(/ISL Accessibility Platform/)).toBeDefined()
  })
})
