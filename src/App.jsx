import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'
import { API_URL, normalizeBook } from './utils/books'

function App() {
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState('Литература')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cart, setCart] = useState([])

  const location = useLocation()

  const cartCount = useMemo(() => cart.length, [cart])

  const fetchBooks = async (searchTerm) => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams({
        q: searchTerm,
        limit: '24',
      })
      const response = await fetch(`${API_URL}?${params.toString()}`)
      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`)
      }
      const data = await response.json()
      const items = data.docs || []
      setBooks(items.map(normalizeBook))
    } catch (err) {
      setError(err.message || 'Ошибка загрузки')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks(query)
  }, [])

  const handleSearch = (value) => {
    setQuery(value)
    fetchBooks(value)
  }

  const handleAddToCart = (book) => {
    setCart((prev) => {
      if (prev.find((item) => item.id === book.id)) return prev
      return [...prev, book]
    })
  }

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearCart = () => {
    setCart([])
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand__badge">Online</span>
          <div>
            <p className="brand__name">Книжный Онлайн Магазин</p>
            <p className="brand__desc">Минимализм, скорость и тысячи книг</p>
          </div>
        </div>
        <nav className="nav">
          <Link className={location.pathname === '/' ? 'nav__link nav__link--active' : 'nav__link'} to="/">
            Каталог
          </Link>
          <Link className={location.pathname === '/cart' ? 'nav__link nav__link--active' : 'nav__link'} to="/cart">
            Корзина
            <span className="nav__count">{cartCount}</span>
          </Link>
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                query={query}
                books={books}
                loading={loading}
                error={error}
                onSearch={handleSearch}
                onAdd={handleAddToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartPage
                cart={cart}
                onRemove={handleRemoveFromCart}
                onClear={handleClearCart}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
