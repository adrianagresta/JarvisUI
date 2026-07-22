import { useEffect, useState, type FormEvent } from 'react'
import './assets/style/Login.css'
import './App.css'
import JHeader from './assets/components/JHeader';
import JFooter from './assets/components/JFooter';
import Content from './assets/components/Content';

// Configure this URL to match your Java backend endpoint
const API_ENDPOINT = '/api/v1';

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isError, setIsError] = useState(false)
  const [errorKey, setErrorKey] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    document.title = "JARVIS";
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setIsError(false)
    setErrorMessage('')

    try {
      const response = await fetch(API_ENDPOINT + "/auth/login", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        throw new Error('Invalid credentials')
      }

      const token = await response.text()
      // Store token (JWT) in localStorage/sessionStorage
      if (token) {
        localStorage.setItem('jwt_token', token.trim())
      }
      setIsAuthenticated(true)
    } catch (err: any) {
      console.error(err)
      setIsError(true)
      setErrorKey((prev) => prev + 1)
      setErrorMessage(err.message || 'Connection failed to the backend.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('jwt_token')
    setIsAuthenticated(false)
    setUsername('')
    setPassword('')
  }

  if (isAuthenticated) {
    return (
      <div className="flexbase">
        <JHeader />
        <Content />
        <JFooter />
      </div>
    )
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Sign In</h1>
          <p>Enter your credentials to access the console</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              disabled={isLoading}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`login-input ${isError ? 'input-error-animate' : ''}`}
              key={`username-${errorKey}`}
              placeholder="e.g. administrator"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              disabled={isLoading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`login-input ${isError ? 'input-error-animate' : ''}`}
              key={`password-${errorKey}`}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="login-submit-btn"
          >
            {isLoading ? 'Verifying...' : 'Sign In'}
          </button>
        </form>

        {errorMessage && (
          <div
            style={{
              color: '#ef4444',
              fontSize: '14px',
              textAlign: 'center',
              marginTop: '-8px',
            }}
          >
            {errorMessage}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
