import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useWorkspace } from '../../context/WorkspaceContext'
import { navLinks } from '../../data/content'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { BrandMark } from './BrandMark'

type NavbarProps = {
  variant?: 'dark' | 'light'
}

export function Navbar({ variant = 'light' }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(12)
  const location = useLocation()
  const { session } = useWorkspace()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const solid = variant === 'light' || scrolled || open
  const tone = solid ? 'light' : 'dark'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition duration-300',
        solid ? 'border-b border-line/80 bg-paper/92 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <BrandMark tone={tone} />

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  'text-sm tracking-wide transition',
                  tone === 'dark' ? 'text-cream/70 hover:text-cream' : 'text-ink/60 hover:text-ink',
                  isActive && (tone === 'dark' ? 'text-gold-soft' : 'text-ink'),
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {session ? (
            <Button to="/workspace" variant="gold" size="sm">
              Open dashboard
            </Button>
          ) : (
            <>
              <Button to="/login" variant={tone === 'dark' ? 'ghost' : 'outline'} size="sm">
                Log in
              </Button>
              <Button to="/signup" variant="gold" size="sm">
                Open a workspace
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className={cn(
            'grid h-11 w-11 place-items-center rounded-full border lg:hidden',
            tone === 'dark' ? 'border-white/15 text-cream' : 'border-line text-ink',
          )}
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper px-5 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink key={link.href} to={link.href} className="text-lg text-ink">
                {link.label}
              </NavLink>
            ))}
            <div className="mt-2 grid gap-3">
              {session ? (
                <Button to="/workspace" fullWidth>
                  Open dashboard
                </Button>
              ) : (
                <>
                  <Button to="/login" variant="outline" fullWidth>
                    Log in
                  </Button>
                  <Button to="/signup" fullWidth>
                    Open a workspace
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
