import { formatAuthors } from '../utils/books'

function CartPage({ cart, onRemove, onClear }) {
  return (
    <section className="section">
      <div className="section__header">
        <div>
          <h1>Корзина</h1>
          <p className="muted">Добавляйте книги кнопкой плюс. Здесь можно убрать лишнее.</p>
        </div>
        <button className="ghost" type="button" onClick={onClear} disabled={cart.length === 0}>
          Очистить
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="status">Пока пусто. Вернитесь в каталог и выберите книги.</p>
      ) : (
        <div className="cart">
          {cart.map((book) => (
            <div className="cart__item" key={book.id}>
              <div>
                <p className="cart__title">{book.title}</p>
                <p className="muted">{formatAuthors(book.authors)}</p>
              </div>
              <div className="cart__actions">
                <span className="price">{book.price}</span>
                <button className="ghost" type="button" onClick={() => onRemove(book.id)}>
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default CartPage
