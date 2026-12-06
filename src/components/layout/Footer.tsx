import { Link } from 'react-router-dom'
import { brand, navLinks } from '../../data/content'
import { BrandMark } from './BrandMark'

const legal = [
  { label: 'Privacy', href: '/contact' },
  { label: 'Terms', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <BrandMark />
          <p className="max-w-md text-sm leading-relaxed text-muted">{brand.description}</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-ink/50 uppercase">Product</p>
          <ul className="space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-ink/70 hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-ink/50 uppercase">Workspace</p>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/login" className="text-ink/70 hover:text-ink">
                Restaurant login
              </Link>
            </li>
            <li>
              <Link to="/signup" className="text-ink/70 hover:text-ink">
                Create restaurant
              </Link>
            </li>
            {legal.map((item) => (
              <li key={item.label}>
                <Link to={item.href} className="text-ink/70 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {brand.name}. QR ordering for hospitality.</p>
          <p>Shared backend for web and mobile. Frontend phase.</p>
        </div>
      </div>
    </footer>
  )
}
