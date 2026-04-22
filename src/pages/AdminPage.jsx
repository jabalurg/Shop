import { useState } from 'react'

function AdminPage({ defaultAdmin, orders, settings, stats, users, onSaveSettings }) {
  const [form, setForm] = useState(settings)
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSaveSettings(form)
    setMessage('Store settings saved to localStorage.')
  }

  return (
    <section className="section">
      <div className="hero hero--compact">
        <div>
          <p className="eyebrow">Admin panel</p>
          <h1>Control the shop from one place</h1>
          <p className="hero__text">
            The admin page changes the main page content and stores those changes locally.
          </p>
        </div>
        <div className="panel panel--accent">
          <p className="panel__label">Admin account</p>
          <p className="panel__line">{defaultAdmin.email}</p>
        </div>
      </div>

      <div className="metrics">
        <article className="metric">
          <p className="metric__value">{users.length}</p>
          <p className="metric__label">Users</p>
        </article>
        <article className="metric">
          <p className="metric__value">{orders.length}</p>
          <p className="metric__label">Orders</p>
        </article>
        <article className="metric">
          <p className="metric__value">{stats.booksLoaded}</p>
          <p className="metric__label">Books on homepage</p>
        </article>
      </div>

      {message ? <p className="status">{message}</p> : null}

      <form className="form-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Hero title</span>
          <input
            type="text"
            value={form.heroTitle}
            onChange={(event) => setForm({ ...form, heroTitle: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Hero text</span>
          <textarea
            rows="4"
            value={form.heroText}
            onChange={(event) => setForm({ ...form, heroText: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Featured search query</span>
          <input
            type="text"
            value={form.featuredQuery}
            onChange={(event) => setForm({ ...form, featuredQuery: event.target.value })}
          />
        </label>
        <label className="field">
          <span>Announcement</span>
          <input
            type="text"
            value={form.announcement}
            onChange={(event) => setForm({ ...form, announcement: event.target.value })}
          />
        </label>
        <button className="button button--dark" type="submit">
          Save admin settings
        </button>
      </form>

      <div className="panel">
        <p className="panel__label">Recent orders</p>
        {orders.length === 0 ? (
          <p className="muted">No orders yet.</p>
        ) : (
          <div className="table">
            {orders.slice(0, 5).map((order) => (
              <div className="table__row" key={order.id}>
                <span>{order.id}</span>
                <span>{order.customer}</span>
                <span>{order.totalItems} items</span>
                <span>{order.createdAt}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default AdminPage
