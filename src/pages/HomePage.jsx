import BookCard from '../components/BookCard'
import SearchBar from '../components/SearchBar'

function HomePage({ query, books, loading, error, onSearch, onAdd, settings, stats }) {
  return (
    <section className="section">
      <div className="hero">
        <div>
          <p className="eyebrow">Main page</p>
          <h1>{settings.heroTitle}</h1>
          <p className="hero__text">{settings.heroText}</p>
          <p className="announcement">{settings.announcement}</p>
        </div>
        <div className="hero__side">
          <div className="panel panel--accent">
            <p className="panel__label">Store data</p>
            <p className="panel__line">{stats.booksLoaded} books loaded from API</p>
            <p className="panel__line">{stats.totalUsers} users saved locally</p>
            <p className="panel__line">{stats.ordersCount} orders stored</p>
          </div>
        </div>
      </div>

      <div className="section__header">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2 className="section__title">Search and curate books for customers</h2>
        </div>
        <SearchBar defaultValue={query} onSearch={onSearch} />
      </div>

      <div className="meta">
        <p className="meta__label">Current query</p>
        <p className="meta__value">{query}</p>
      </div>

      {loading && <p className="status">Loading books from Open Library...</p>}
      {error && (
        <div className="status status--error">
          <p>Failed to load books.</p>
          <p className="muted">{error}</p>
        </div>
      )}

      {!loading && !error && books.length === 0 && (
        <p className="status">Nothing found. Try another query.</p>
      )}

      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onAdd={onAdd} />
        ))}
      </div>
    </section>
  )
}

export default HomePage
