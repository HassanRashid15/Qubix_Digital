import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { StaggeredMenu } from '../StaggeredMenu'

describe('StaggeredMenu', () => {
  const mockItems = [
    { label: 'Home', ariaLabel: 'Navigate to Home', link: '/' },
    { label: 'About', ariaLabel: 'Navigate to About', link: '/about' },
    { label: 'Contact', ariaLabel: 'Navigate to Contact', link: '/contact' },
  ]

  it('renders the menu button', () => {
    render(<StaggeredMenu items={mockItems} isFixed={false} />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })
    expect(menuButton).toBeInTheDocument()
  })

  it('opens the menu when button is clicked', () => {
    render(<StaggeredMenu items={mockItems} isFixed={false} />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })
    
    fireEvent.click(menuButton)
    
    // After clicking, the button should have aria-expanded="true"
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('renders menu items when open', () => {
    render(<StaggeredMenu items={mockItems} isFixed={false} />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })
    
    fireEvent.click(menuButton)
    
    // Check if menu items are rendered
    mockItems.forEach((item) => {
      const menuItem = screen.getByRole('menuitem', { name: item.label })
      expect(menuItem).toBeInTheDocument()
    })
  })

  it('has proper ARIA attributes', () => {
    render(<StaggeredMenu items={mockItems} isFixed={false} />)
    const menuButton = screen.getByRole('button')
    
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveAttribute('aria-controls', 'staggered-menu-panel')
  })

  it('calls onMenuOpen callback when menu opens', () => {
    const onMenuOpen = jest.fn()
    render(<StaggeredMenu items={mockItems} isFixed={false} onMenuOpen={onMenuOpen} />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })
    
    fireEvent.click(menuButton)
    
    expect(onMenuOpen).toHaveBeenCalledTimes(1)
  })

  it('calls onMenuClose callback when menu closes', () => {
    const onMenuClose = jest.fn()
    render(<StaggeredMenu items={mockItems} isFixed={false} onMenuClose={onMenuClose} />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })
    
    // Open the menu
    fireEvent.click(menuButton)
    
    // Close the menu
    fireEvent.click(menuButton)
    
    expect(onMenuClose).toHaveBeenCalledTimes(1)
  })
})
