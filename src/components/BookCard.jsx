import { formatAuthors } from '../utils/books'

function BookCard({ book, onAdd }) {
  return (
    <article className="card">
      <div className="card__cover">
        {book.thumbnail ? (
          <img src={book.thumbnail} alt={book.title} />
        ) : (
          <div className="card__placeholder">Без обложки</div>
        )}
      </div>
      <div className="card__body">
        <h3>{book.title}</h3>
        <p className="muted">{formatAuthors(book.authors)}</p>
        <p className="card__desc">{book.description}</p>
      </div>
      <div className="card__footer">
        <div>
          <p className="price">{book.price}</p>
          <p className="muted">{book.publishedDate}</p>
        </div>
        <div className="card__actions">
          <a className="link" href={book.infoLink} target="_blank" rel="noreferrer">
            Подробнее
          </a>
          <button className="icon-button" type="button" onClick={() => onAdd(book)}>
            +
          </button>
        </div>
      </div>
    </article>
  )
}

export default BookCard
