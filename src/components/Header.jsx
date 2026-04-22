import { Link } from 'react-router-dom'

function Header({ cartCount, currentPath, currentUser, onLogout }) {
  const navItems = [
    { path: '/', label: 'Main' },
    { path: '/auth', label: currentUser ? 'Account' : 'Login' },
    { path: '/about', label: 'About us' },
    { path: '/admin', label: 'Admin panel' },
    { path: '/cart', label: 'Cart' },
  ]

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__stamp">BookStor</span>
        <div>
          <p className="header__title">Meaningful online bookshop</p>
          <p className="header__subtitle">Frontend project with API, auth, storage and admin flow</p>
        </div>
      </div>

      <nav className="header__nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            className={currentPath === item.path ? 'header__link header__link--active' : 'header__link'}
            to={item.path}
          >
            {item.label}
            {item.path === '/cart' && cartCount > 0 ? <span className="header__count">{cartCount}</span> : null}
          </Link>
        ))}
      </nav>

      <div className="header__account">
        {currentUser ? (
          <>
            <div>
              <p className="header__user">{currentUser.name}</p>
              <p className="header__role">{currentUser.role === 'admin' ? 'Administrator' : 'Customer'}</p>
            </div>
            <button className="button button--ghost" type="button" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <p className="header__role">Guest mode</p>
        )}
      </div>
    </header>
  )
}

export default Header
