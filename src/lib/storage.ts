import type { MenuItem, RestaurantAccount, Session } from '../types/workspace'

const SESSION_KEY = 'dineora.session'
const ACCOUNTS_KEY = 'dineora.accounts'

function menuKey(email: string) {
  return `dineora.menu.${email.toLowerCase()}`
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function readSession(): Session | null {
  return readJson<Session | null>(SESSION_KEY, null)
}

export function writeSession(session: Session) {
  writeJson(SESSION_KEY, session)
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function readAccounts(): RestaurantAccount[] {
  return readJson<RestaurantAccount[]>(ACCOUNTS_KEY, [])
}

export function upsertAccount(account: RestaurantAccount) {
  const accounts = readAccounts().filter((item) => item.email.toLowerCase() !== account.email.toLowerCase())
  accounts.push(account)
  writeJson(ACCOUNTS_KEY, accounts)
}

export function findAccount(email: string, password: string) {
  return (
    readAccounts().find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
    ) ?? null
  )
}

export function updateAccountProfile(email: string, patch: Partial<Session>) {
  const accounts = readAccounts()
  const index = accounts.findIndex((item) => item.email.toLowerCase() === email.toLowerCase())
  if (index === -1) return
  accounts[index] = { ...accounts[index], ...patch }
  writeJson(ACCOUNTS_KEY, accounts)
}

export function toSession(account: RestaurantAccount): Session {
  return {
    restaurantName: account.restaurantName,
    ownerName: account.ownerName,
    email: account.email,
    phone: account.phone,
    city: account.city,
  }
}

export function readMenu(email: string): MenuItem[] {
  return readJson<MenuItem[]>(menuKey(email), [])
}

export function writeMenu(email: string, items: MenuItem[]) {
  writeJson(menuKey(email), items)
}
