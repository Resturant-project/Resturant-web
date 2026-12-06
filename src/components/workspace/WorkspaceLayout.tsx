import {
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
  UtensilsCrossed,
} from 'lucide-react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useWorkspace } from '../../context/WorkspaceContext'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

const links = [
  { to: '/workspace', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/workspace/orders', label: 'Orders', icon: ClipboardList, end: false },
  { to: '/workspace/menu', label: 'Menu', icon: UtensilsCrossed, end: false },
  { to: '/workspace/settings', label: 'Settings', icon: Settings, end: false },
]

export function WorkspaceLayout() {
  const { session, signOut } = useWorkspace()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-espresso text-cream lg:sticky lg:top-0 lg:h-screen">
        <div className="flex h-full flex-col px-5 py-6">
          <p className="font-display text-2xl leading-tight text-cream">{session?.restaurantName}</p>

          <nav className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:flex-1 lg:flex-col lg:overflow-visible">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm whitespace-nowrap transition',
                    isActive ? 'bg-gold text-ink' : 'text-cream/70 hover:bg-white/5 hover:text-cream',
                  )
                }
              >
                <link.icon size={16} />
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Button
            variant="ghost"
            className="mt-4 hidden border border-white/10 lg:inline-flex"
            onClick={() => {
              signOut()
              navigate('/')
            }}
          >
            <LogOut size={16} />
            Log out
          </Button>
        </div>
      </aside>
      <div className="min-h-screen">
        <Outlet />
      </div>
    </div>
  )
}
