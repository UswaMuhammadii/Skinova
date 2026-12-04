import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Logo } from '../brand/Logo.tsx'
import { Button } from '../ui/Button.tsx'
import { Container } from './Container.tsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/ingredients', label: 'Explore Ingredients' },
  { to: '/concerns', label: 'Skin Concerns' },
  { to: '/routine', label: 'My Routine' },
  { to: '/about', label: 'About' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition duration-300 ${
        scrolled || open ? 'border-b border-sage-deep/10 bg-ivory/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-ink ${isActive ? 'text-sage-deep' : 'text-ink-soft'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button to="/profile">Get Started</Button>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-sage-deep/10 bg-white/70 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>
      {open ? (
        <div id="mobile-nav" className="border-t border-sage-deep/10 bg-ivory/95 lg:hidden">
          <Container className="flex flex-col gap-2 py-5">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-lg ${isActive ? 'bg-sage-50 text-sage-deep' : 'text-ink'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button to="/profile" className="mt-3">
              Get Started
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
