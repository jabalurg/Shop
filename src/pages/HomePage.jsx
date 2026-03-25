import BookCard from '../components/BookCard'
import SearchBar from '../components/SearchBar'

function HomePage({ query, books, loading, error, onSearch, onAdd }) {
  return (
    <section className="section">
      <div className="section__header">
        <div>
          <h1>Найди следующую книгу</h1>
          <p className="muted">
            Поиск идет через Open Library, чтобы вы могли найти множество изданий по теме.
          </p>
        </div>
        <SearchBar defaultValue={query} onSearch={onSearch} />
      </div>

      <div className="meta">
        <p className="meta__label">Запрос</p>
        <p className="meta__value">{query}</p>
      </div>

      {loading && <p className="status">Загружаем книги...</p>}
      {error && (
        <div className="status status--error">
          <p>Не удалось получить список книг.</p>
          <p className="muted">{error}</p>
        </div>
      )}

      {!loading && !error && books.length === 0 && (
        <p className="status">Ничего не найдено. Попробуйте другой запрос.</p>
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
