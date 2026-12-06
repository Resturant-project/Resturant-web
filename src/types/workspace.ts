export type Session = {
  restaurantName: string
  ownerName: string
  email: string
  phone: string
  city: string
}

export type RestaurantAccount = Session & {
  password: string
}

export type MenuItem = {
  id: string
  name: string
  description: string
  price: string
  category: string
  available: boolean
}

export type OrderStatus =
  | 'placed'
  | 'accepted'
  | 'preparing'
  | 'ready'
  | 'serving'
  | 'served'
  | 'completed'

export type Order = {
  id: string
  table: string
  items: string
  total: string
  status: OrderStatus
  time: string
}

export const orderStatuses: { id: OrderStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'placed', label: 'Placed' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'preparing', label: 'Preparing' },
  { id: 'ready', label: 'Ready' },
  { id: 'serving', label: 'Serving' },
  { id: 'served', label: 'Served' },
  { id: 'completed', label: 'Completed' },
]
