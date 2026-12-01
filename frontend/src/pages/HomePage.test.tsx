import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('HomePage recognition preview', () => {
  it('renders the ISL A image and recognition status', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )

    expect(screen.getByRole('img', { name: 'Indian Sign Language letter A hand gesture' })).toBeDefined()
    expect(screen.getByText('Detected Sign A')).toBeDefined()
    expect(screen.getByText('A')).toBeDefined()
    expect(screen.getByText('Recognition ready')).toBeDefined()
  })
})
