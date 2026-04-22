import { useState } from 'react'

const loginInitialState = {
  email: '',
  password: '',
}

const registerInitialState = {
  name: '',
  email: '',
  password: '',
}

function AuthPage({ currentUser, defaultAdmin, onLogin, onRegister }) {
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(loginInitialState)
  const [registerForm, setRegisterForm] = useState(registerInitialState)
  const [message, setMessage] = useState('')

  const handleLoginSubmit = (event) => {
    event.preventDefault()
    const result = onLogin(loginForm)
    setMessage(result.message)
    if (result.ok) {
      setLoginForm(loginInitialState)
    }
  }

  const handleRegisterSubmit = (event) => {
    event.preventDefault()
    const result = onRegister(registerForm)
    setMessage(result.message)
    if (result.ok) {
      setRegisterForm(registerInitialState)
    }
  }

  return (
    <section className="section">
      <div className="hero hero--compact">
        <div>
          <p className="eyebrow">Registration & Login page</p>
          <h1>Manage customer access to the store</h1>
          <p className="hero__text">
            This page demonstrates forms, state management and localStorage session handling.
          </p>
        </div>
        <div className="panel panel--accent">
          <p className="panel__label">Admin demo account</p>
          <p className="panel__line">{defaultAdmin.email}</p>
          <p className="panel__line">{defaultAdmin.password}</p>
        </div>
      </div>

      {currentUser ? (
        <div className="panel">
          <p className="panel__label">Current session</p>
          <h2>{currentUser.name}</h2>
          <p className="muted">{currentUser.email}</p>
        </div>
      ) : null}

      <div className="auth-switcher">
        <button
          className={mode === 'login' ? 'button button--dark' : 'button button--ghost'}
          type="button"
          onClick={() => setMode('login')}
        >
          Login
        </button>
        <button
          className={mode === 'register' ? 'button button--dark' : 'button button--ghost'}
          type="button"
          onClick={() => setMode('register')}
        >
          Register
        </button>
      </div>

      {message ? <p className="status">{message}</p> : null}

      {mode === 'login' ? (
        <form className="form-card" onSubmit={handleLoginSubmit}>
          <label className="field">
            <span>Email</span>
            <input
              required
              type="email"
              value={loginForm.email}
              onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              required
              type="password"
              value={loginForm.password}
              onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
            />
          </label>
          <button className="button button--dark" type="submit">
            Sign in
          </button>
        </form>
      ) : (
        <form className="form-card" onSubmit={handleRegisterSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              required
              type="text"
              value={registerForm.name}
              onChange={(event) => setRegisterForm({ ...registerForm, name: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              required
              type="email"
              value={registerForm.email}
              onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              required
              type="password"
              value={registerForm.password}
              onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })}
            />
          </label>
          <button className="button button--dark" type="submit">
            Create account
          </button>
        </form>
      )}
    </section>
  )
}

export default AuthPage
