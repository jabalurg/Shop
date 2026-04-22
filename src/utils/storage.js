const USERS_KEY = 'bookstor-users'
const SESSION_KEY = 'bookstor-session'
const SETTINGS_KEY = 'bookstor-settings'

export const defaultAdmin = {
  id: 'admin-root',
  name: 'BookStor Admin',
  email: 'admin@bookstor.shop',
  password: 'admin123',
  role: 'admin',
}

const defaultSettings = {
  heroTitle: 'Curated books for readers who want more than random recommendations',
  heroText:
    'Search a real catalog, save your cart locally and manage the storefront through an admin panel built for coursework and for practical frontend skills.',
  featuredQuery: 'software engineering',
  announcement: 'Student project storefront: API + Local Storage + multi-page React architecture.',
}

const defaultSession = {
  currentUser: null,
  cart: [],
  orders: [],
}

const readStorage = (key, fallbackValue) => {
  if (typeof window === 'undefined') return fallbackValue
  try {
    const rawValue = window.localStorage.getItem(key)
    if (!rawValue) return fallbackValue
    return JSON.parse(rawValue)
  } catch {
    return fallbackValue
  }
}

const writeStorage = (key, value) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, JSON.stringify(value))
}

export function loadUsers() {
  const users = readStorage(USERS_KEY, null)
  if (users && users.length > 0) return users
  writeStorage(USERS_KEY, [defaultAdmin])
  return [defaultAdmin]
}

export function saveUsers(users) {
  writeStorage(USERS_KEY, users)
}

export function loadSession() {
  const session = readStorage(SESSION_KEY, defaultSession)
  return {
    currentUser: session.currentUser || null,
    cart: (session.cart || []).map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    })),
    orders: session.orders || [],
  }
}

export function saveSession(session) {
  writeStorage(SESSION_KEY, session)
}

export function loadSettings() {
  return readStorage(SETTINGS_KEY, defaultSettings)
}

export function saveSettings(settings) {
  writeStorage(SETTINGS_KEY, settings)
}

export function createUser({ name, email, password }) {
  return {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `user-${Date.now()}`,
    name,
    email,
    password,
    role: 'customer',
  }
}

export function createOrder(cart, currentUser) {
  return {
    id: `ORD-${Math.floor(Date.now() / 1000)}`,
    customer: currentUser.email,
    totalItems: cart.reduce((sum, item) => sum + item.quantity, 0),
    createdAt: new Date().toLocaleString(),
    items: cart,
  }
}
