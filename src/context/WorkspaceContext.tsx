import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { createId } from '../lib/ids'
import {
  clearSession,
  findAccount,
  readMenu,
  readSession,
  toSession,
  updateAccountProfile,
  upsertAccount,
  writeMenu,
  writeSession,
} from '../lib/storage'
import type { SignupValues } from '../types'
import type { MenuItem, Session } from '../types/workspace'

type WorkspaceContextValue = {
  session: Session | null
  menu: MenuItem[]
  signUp: (values: SignupValues) => void
  signIn: (email: string, password: string) => string | null
  signOut: () => void
  updateProfile: (patch: Partial<Session>) => void
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void
  toggleMenuItem: (id: string) => void
  removeMenuItem: (id: string) => void
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => readSession())
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const current = readSession()
    return current ? readMenu(current.email) : []
  })

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      session,
      menu,
      signUp(values) {
        const account = {
          restaurantName: values.restaurantName.trim(),
          ownerName: values.ownerName.trim(),
          email: values.email.trim().toLowerCase(),
          phone: values.phone.trim(),
          city: values.city.trim(),
          password: values.password,
        }
        upsertAccount(account)
        const next = toSession(account)
        writeSession(next)
        setSession(next)
        const items = readMenu(next.email)
        setMenu(items)
      },
      signIn(email, password) {
        const account = findAccount(email, password)
        if (!account) return 'No restaurant workspace matches this email and password. Sign up first.'
        const next = toSession(account)
        writeSession(next)
        setSession(next)
        setMenu(readMenu(next.email))
        return null
      },
      signOut() {
        clearSession()
        setSession(null)
        setMenu([])
      },
      updateProfile(patch) {
        if (!session) return
        const next = { ...session, ...patch }
        writeSession(next)
        updateAccountProfile(session.email, next)
        setSession(next)
      },
      addMenuItem(item) {
        if (!session) return
        const next = [{ ...item, id: createId() }, ...menu]
        setMenu(next)
        writeMenu(session.email, next)
      },
      toggleMenuItem(id) {
        if (!session) return
        const next = menu.map((item) => (item.id === id ? { ...item, available: !item.available } : item))
        setMenu(next)
        writeMenu(session.email, next)
      },
      removeMenuItem(id) {
        if (!session) return
        const next = menu.filter((item) => item.id !== id)
        setMenu(next)
        writeMenu(session.email, next)
      },
    }),
    [menu, session],
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) throw new Error('useWorkspace must be used inside WorkspaceProvider')
  return context
}
