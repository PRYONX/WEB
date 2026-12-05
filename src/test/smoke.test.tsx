import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { siteData } from '../data/site-data'

describe('siteData', () => {
  it('has required navigation entries', () => {
    const names = siteData.navigation.map((n) => n.name)
    expect(names).toContain('Home')
    expect(names).toContain('Products')
    expect(names).toContain('Contact Us')
  })

  it('has all four products', () => {
    expect(siteData.products).toHaveLength(4)
    expect(siteData.products.map((p) => p.id)).toEqual([
      'ai-call-agent',
      'youdoc',
      'zero-cloud',
      'meeting-analyzer',
    ])
  })
})

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('renders as link when href provided', () => {
    render(
      <MemoryRouter>
        <Button href="/contact">Go</Button>
      </MemoryRouter>
    )
    expect(screen.getByRole('link')).toHaveAttribute('href', '/contact')
  })
})
