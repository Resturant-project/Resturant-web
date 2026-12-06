export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isPhone(value: string) {
  return /^[+]?[\d\s()-]{8,20}$/.test(value.trim())
}

export function minLength(value: string, length: number) {
  return value.trim().length >= length
}

export function required(value: string) {
  return value.trim().length > 0
}
