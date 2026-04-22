import { formatAuthors } from '../utils/books'

function CartPage({ cart, checkoutStatus, currentUser, onChangeQuantity, onCheckout, onClear, onRemove }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="section">
      <div className="hero hero--compact">
        <div>
          <p className="eyebrow">Shopping cart</p>
          <h1>Review the order before checkout</h1>
          <p className="hero__text">
            Cart data is saved in localStorage, so the user keeps selected books after page reload.
          </p>
        </div>
        <div className="panel panel--accent">
          <p className="panel__label">Session</p>
          <p className="panel__line">{currentUser ? currentUser.email : 'Guest checkout disabled'}</p>
          <p className="panel__line">{totalItems} total items</p>
        </div>
      </div>

      <div className="section__header">
        <div>
          <p className="eyebrow">Your basket</p>
          <h2 className="section__title">Ready for reservation</h2>
        </div>
        <button className="button button--ghost" type="button" onClick={onClear} disabled={cart.length === 0}>
          Clear cart
        </button>
      </div>

      {checkoutStatus ? <p className="status">{checkoutStatus}</p> : null}

      {cart.length === 0 ? (
        <p className="status">Cart is empty. Go back to the main page and add books.</p>
      ) : (
        <div className="cart-list">
          {cart.map((book) => (
            <div className="cart__item" key={book.id}>
              <div>
                <p className="cart__title">{book.title}</p>
                <p className="muted">{formatAuthors(book.authors)}</p>
              </div>
              <div className="cart__actions">
                <div className="quantity">
                  <button className="quantity__button" type="button" onClick={() => onChangeQuantity(book.id, 'decrease')}>
                    -
                  </button>
                  <span>{book.quantity}</span>
                  <button className="quantity__button" type="button" onClick={() => onChangeQuantity(book.id, 'increase')}>
                    +
                  </button>
                </div>
                <button className="button button--ghost" type="button" onClick={() => onRemove(book.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="button button--dark" type="button" onClick={onCheckout}>
        Checkout
      </button>
    </section>
  )
}

export default CartPage
