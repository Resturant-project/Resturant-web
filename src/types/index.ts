export type NavLink = {
  label: string
  href: string
}

export type PricingPlan = {
  id: string
  name: string
  price: string
  cadence: string
  description: string
  featured?: boolean
  cta: string
  features: string[]
}

export type ServiceItem = {
  id: string
  title: string
  summary: string
  details: string[]
}

export type LoginValues = {
  email: string
  password: string
  remember: boolean
}

export type SignupValues = {
  restaurantName: string
  ownerName: string
  email: string
  phone: string
  city: string
  password: string
  confirmPassword: string
}

export type ContactValues = {
  name: string
  email: string
  restaurant: string
  message: string
}
