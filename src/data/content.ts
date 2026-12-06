import type { NavLink, PricingPlan, ServiceItem } from '../types'

export const brand = {
  name: 'Dineora',
  mark: 'D',
  tagline: 'Every table. One scan. Zero waiting.',
  description:
    'A QR-based restaurant operating system. Guests order from the browser. Staff run the floor. You keep every restaurant, table, and ticket in one workspace.',
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const stats = [
  { value: '90s', label: 'Typical guest order time' },
  { value: '0 apps', label: 'Required for diners' },
  { value: 'Live', label: 'Kitchen and table updates' },
  { value: 'SaaS', label: 'One platform, many restaurants' },
]

export const steps = [
  {
    number: '01',
    title: 'Print a table QR',
    body: 'Create tables, generate a unique code for each seat, and place it on the table. The URL already knows the restaurant and table.',
  },
  {
    number: '02',
    title: 'Guests order in the browser',
    body: 'No download. No account. They open the menu, customize dishes, add notes, and send the ticket straight to your floor.',
  },
  {
    number: '03',
    title: 'Staff run the ticket live',
    body: 'Orders land on the staff board. Status moves from accepted to served. The guest watches progress without refreshing.',
  },
]

export const features = [
  {
    title: 'Guest ordering without accounts',
    body: 'Scan, browse, customize, and pay-path ready checkout. Every order is bound to the restaurant and table, not a guess from the phone.',
  },
  {
    title: 'Live kitchen tickets',
    body: 'Incoming, preparing, ready, and served — staff update status in one tap. Guests see the same state in real time.',
  },
  {
    title: 'Call waiter, with control',
    body: 'A dedicated request from the table. Staff acknowledge it. Cooldowns stop accidental repeats from filling the board.',
  },
  {
    title: 'QR and table management',
    body: 'Create tables, preview codes, download one or a printable set, deactivate seats, and regenerate a code when a table changes.',
  },
  {
    title: 'Menu that updates itself',
    body: 'Categories, photos, prices, extras, and 86’d items. Change it once in admin. The guest menu reflects it immediately.',
  },
  {
    title: 'Multi-restaurant SaaS',
    body: 'Each restaurant signs up, brands its space, invites staff, and keeps data isolated. Super admin oversees the platform.',
  },
]

export const services: ServiceItem[] = [
  {
    id: 'guest',
    title: 'Guest QR dining',
    summary: 'The table becomes the waiter — menu, cart, notes, tracking, and a call button in the mobile browser.',
    details: [
      'Unique table URLs that open the correct restaurant menu',
      'Category browsing, item photos, extras, and special instructions',
      'Cart review and duplicate-submit protection',
      'Visual order tracking from placed to served',
    ],
  },
  {
    id: 'floor',
    title: 'Floor & kitchen operations',
    summary: 'A staff board built for tablets, phones, and the pass — not a desktop reporting tool pretending to be a KDS.',
    details: [
      'Incoming tickets grouped by status',
      'One-tap accept, reject, and progress updates',
      'Waiter-call queue with acknowledge and complete',
      'Clear table numbers, timestamps, and item notes',
    ],
  },
  {
    id: 'admin',
    title: 'Restaurant admin workspace',
    summary: 'Menus, tables, QR codes, staff accounts, branding, and daily sales — in one authenticated dashboard.',
    details: [
      'Profile, logo, and brand settings',
      'Category and item management with availability toggles',
      'Staff invitations with role-based access',
      'Daily and historical order summaries',
    ],
  },
  {
    id: 'platform',
    title: 'Platform for many restaurants',
    summary: 'Dineora is a SaaS product. Independent rooms and hospitality groups both get isolated workspaces.',
    details: [
      'Restaurant self-serve signup',
      'Super admin, restaurant admin, and staff roles',
      'Per-restaurant data isolation',
      'Ready for Django REST Framework on the shared backend',
    ],
  },
]

export const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    cadence: '/month',
    description: 'For a single room finding its digital floor.',
    cta: 'Start with Starter',
    features: [
      '1 restaurant workspace',
      'Up to 12 tables and QR codes',
      'Guest menu, cart, and tracking',
      'Staff order board',
      'Call waiter',
      'Email support',
    ],
  },
  {
    id: 'service',
    name: 'Service',
    price: '$79',
    cadence: '/month',
    description: 'The operating cadence most restaurants actually need.',
    featured: true,
    cta: 'Choose Service',
    features: [
      'Everything in Starter',
      'Up to 40 tables',
      'Menu extras and 86 toggles',
      'Printable QR packs',
      'Staff accounts and roles',
      'Daily sales snapshot',
      'Priority support',
    ],
  },
  {
    id: 'house',
    name: 'House',
    price: '$179',
    cadence: '/month',
    description: 'For groups running more than one room from the same brand.',
    cta: 'Talk to us',
    features: [
      'Everything in Service',
      'Unlimited tables',
      'Multiple restaurant workspaces',
      'Advanced order history',
      'Onboarding session',
      'Dedicated success contact',
    ],
  },
]

export const testimonials = [
  {
    quote:
      'The floor should not wait on a notepad. Guests order, the pass sees it, and the table already knows when food is walking.',
    name: 'Floor-first design',
    role: 'Built with operators, not generic dashboards',
  },
  {
    quote:
      'Diners should never install an app to eat. A scan is enough. The restaurant still gets a complete ticket, table, and trail.',
    name: 'No-app guest path',
    role: 'Browser-native by requirement',
  },
  {
    quote:
      'One workspace per restaurant, isolated data, and roles that match the building: owner, staff, and the platform above them.',
    name: 'SaaS, not a single-site script',
    role: 'Ready for many kitchens',
  },
]

export const aboutValues = [
  {
    title: 'The table is the product',
    body: 'If the guest path is clumsy, nothing else matters. We design from the scan outward.',
  },
  {
    title: 'Staff deserve fewer taps',
    body: 'Tickets, waiter calls, and status changes should live on one board — not a maze of pages.',
  },
  {
    title: 'Restaurants stay isolated',
    body: 'A SaaS kitchen is not a shared spreadsheet. Every order, menu, and QR belongs to one restaurant.',
  },
  {
    title: 'Real systems, not demo screens',
    body: 'The frontend you are looking at is the first phase. Auth, menus, QR, and live tickets connect to a shared backend next.',
  },
]
