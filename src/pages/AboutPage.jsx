function AboutPage({ orders, settings, stats }) {
  return (
    <section className="section">
      <div className="hero hero--compact">
        <div>
          <p className="eyebrow">About us page</p>
          <h1>Why this shop exists</h1>
          <p className="hero__text">
            BookStor is designed as a practical bookstore frontend: discover books from a real API,
            save cart data locally and manage the storefront from an admin panel.
          </p>
        </div>
        <div className="panel panel--accent">
          <p className="panel__label">Store announcement</p>
          <p className="panel__line">{settings.announcement}</p>
        </div>
      </div>

      <div className="metrics">
        <article className="metric">
          <p className="metric__value">{stats.totalUsers}</p>
          <p className="metric__label">Registered users</p>
        </article>
        <article className="metric">
          <p className="metric__value">{orders.length}</p>
          <p className="metric__label">Saved orders</p>
        </article>
        <article className="metric">
          <p className="metric__value">{settings.featuredQuery}</p>
          <p className="metric__label">Current featured topic</p>
        </article>
      </div>

      <div className="info-grid">
        <article className="panel">
          <p className="panel__label">Frontend topics used</p>
          <ul className="plain-list">
            <li>React routing with 5 pages</li>
            <li>Async API requests with Open Library</li>
            <li>Local Storage for session, cart, users, settings and orders</li>
            <li>Reusable components and separated project structure</li>
          </ul>
        </article>
        <article className="panel">
          <p className="panel__label">Business logic</p>
          <ul className="plain-list">
            <li>Customers search books and add them to cart</li>
            <li>Admin manages homepage content and store note</li>
            <li>Orders are stored locally to simulate a lightweight shop flow</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default AboutPage
