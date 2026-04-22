# BookStor

BookStor is a multi-page React online bookstore built for a frontend coursework project. It uses a real public API, stores user data in `localStorage`, and includes both customer and admin flows.

## Features

- Main page with hero section, search and live book catalog
- Registration & Login page with demo admin account
- About us page explaining the store and frontend topics used
- Admin panel to manage homepage text and featured query
- Cart page with quantity controls and checkout simulation
- Open Library API integration
- `localStorage` for users, session, cart, settings and orders
- Async functions for API loading and checkout flow

## Pages

- `/` main page
- `/auth` registration & login page
- `/about` about us page
- `/admin` admin panel
- `/cart` shopping cart

## Demo admin account

- Email: `admin@bookstor.shop`
- Password: `admin123`

## Tech stack

- React
- React Router
- Vite
- Open Library API
- Local Storage

## Project structure

```text
src/
  components/
  pages/
  utils/
  App.jsx
  App.css
  main.jsx
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

The project is prepared for both Netlify and Vercel:

- `netlify.toml` is included for Netlify
- `vercel.json` is included for Vercel

### Netlify

1. Import the GitHub repository into Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import the GitHub repository into Vercel
2. Framework preset: `Vite`
3. Output directory: `dist`

## Coursework topics covered

- Multi-page frontend application
- GitHub repository
- README documentation
- API usage
- `localStorage`
- Async functions
- Meaningful online shop structure
