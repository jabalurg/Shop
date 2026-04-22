import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import AboutPage from './pages/AboutPage'
import AdminPage from './pages/AdminPage'
import AuthPage from './pages/AuthPage'
import CartPage from './pages/CartPage'
import HomePage from './pages/HomePage'
import {
  createOrder,
  createUser,
  defaultAdmin,
  loadSession,
  loadSettings,
  loadUsers,
  saveSession,
  saveSettings,
  saveUsers,
} from './utils/storage'
import { fetchBooks } from './utils/books'

const initialSettings = loadSettings()

function App() {
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState(initialSettings.featuredQuery)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cart, setCart] = useState(() => loadSession().cart)
  const [orders, setOrders] = useState(() => loadSession().orders)
  const [users, setUsers] = useState(() => loadUsers())
  const [currentUser, setCurrentUser] = useState(() => loadSession().currentUser)
  const [settings, setSettings] = useState(initialSettings)
  const [checkoutStatus, setCheckoutStatus] = useState('')

  const location = useLocation()

  const cartCount = cart.length
  const isAdmin = currentUser?.role === 'admin'

  useEffect(() => {
    saveSession({ currentUser, cart, orders })
  }, [cart, currentUser, orders])

  useEffect(() => {
    saveUsers(users)
  }, [users])

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  useEffect(() => {
    let isMounted = true

    const loadBooks = async () => {
      setLoading(true)
      setError('')
      try {
        const items = await fetchBooks(query)
        if (isMounted) {
          setBooks(items)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Ошибка загрузки')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadBooks()

    return () => {
      isMounted = false
    }
  }, [query])

  const stats = useMemo(() => {
    const orderTotal = orders.reduce((sum, order) => sum + order.totalItems, 0)
    return {
      booksLoaded: books.length,
      totalUsers: users.length,
      ordersCount: orders.length,
      orderTotal,
    }
  }, [books.length, orders, users.length])

  const handleSearch = (value) => {
    setQuery(value)
  }

  const handleAddToCart = (book) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === book.id)
      if (existing) {
        return prev.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...book, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const handleChangeQuantity = (id, direction) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item
          const nextQuantity = direction === 'increase' ? item.quantity + 1 : item.quantity - 1
          return { ...item, quantity: nextQuantity }
        })
        .filter((item) => item.quantity > 0)
    )
  }

  const handleClearCart = () => {
    setCart([])
  }

  const handleRegister = ({ name, email, password }) => {
    const alreadyExists = users.some((user) => user.email.toLowerCase() === email.toLowerCase())
    if (alreadyExists) {
      return { ok: false, message: 'Пользователь с таким email уже существует.' }
    }

    const nextUser = createUser({ name, email, password })
    setUsers((prev) => [...prev, nextUser])
    setCurrentUser(nextUser)
    return { ok: true, message: 'Регистрация прошла успешно.' }
  }

  const handleLogin = ({ email, password }) => {
    const matchedUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() && user.password === password
    )

    if (!matchedUser) {
      return { ok: false, message: 'Неверный email или пароль.' }
    }

    setCurrentUser(matchedUser)
    return { ok: true, message: `Добро пожаловать, ${matchedUser.name}.` }
  }

  const handleLogout = () => {
    setCurrentUser(null)
  }

  const handleSaveSettings = (nextSettings) => {
    setSettings(nextSettings)
    if (nextSettings.featuredQuery !== query) {
      setQuery(nextSettings.featuredQuery)
    }
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      setCheckoutStatus('Сначала добавьте книги в корзину.')
      return
    }

    if (!currentUser) {
      setCheckoutStatus('Для оформления заказа войдите в аккаунт.')
      return
    }

    setCheckoutStatus('Оформляем заказ...')

    await new Promise((resolve) => window.setTimeout(resolve, 900))

    const order = createOrder(cart, currentUser)
    setOrders((prev) => [order, ...prev])
    setCart([])
    setCheckoutStatus(`Заказ ${order.id} оформлен. Мы сохранили его в localStorage.`)
  }

  return (
    <div className="page-shell">
      <Header
        cartCount={cartCount}
        currentPath={location.pathname}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main className="page-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                books={books}
                error={error}
                loading={loading}
                onAdd={handleAddToCart}
                onSearch={handleSearch}
                query={query}
                settings={settings}
                stats={stats}
              />
            }
          />
          <Route
            path="/auth"
            element={
              <AuthPage
                currentUser={currentUser}
                defaultAdmin={defaultAdmin}
                onLogin={handleLogin}
                onRegister={handleRegister}
              />
            }
          />
          <Route
            path="/about"
            element={
              <AboutPage
                orders={orders}
                settings={settings}
                stats={stats}
              />
            }
          />
          <Route
            path="/admin"
            element={
              isAdmin ? (
                <AdminPage
                  defaultAdmin={defaultAdmin}
                  orders={orders}
                  settings={settings}
                  stats={stats}
                  users={users}
                  onSaveSettings={handleSaveSettings}
                />
              ) : (
                <Navigate to="/auth" replace />
              )
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                checkoutStatus={checkoutStatus}
                currentUser={currentUser}
                onChangeQuantity={handleChangeQuantity}
                onCheckout={handleCheckout}
                onClear={handleClearCart}
                onRemove={handleRemoveFromCart}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
