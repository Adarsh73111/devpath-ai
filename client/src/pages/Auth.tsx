import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../api'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      const res = isLogin
        ? await authAPI.login(email, password)
        : await authAPI.signup(name, email, password)
      localStorage.setItem('token', res.data.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.data.user))
      navigate('/learn')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '16px', padding: '2.5rem', width: '100%', maxWidth: '420px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🧠</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>DevPath AI</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem', fontSize: '0.9rem' }}>
            Your personal developer tutor
          </p>
        </div>

        <div style={{
          display: 'flex', background: 'var(--bg)',
          borderRadius: '8px', padding: '4px', marginBottom: '1.5rem'
        }}>
          {['Login', 'Sign Up'].map((tab, i) => (
            <button key={tab} onClick={() => setIsLogin(i === 0)} style={{
              flex: 1, padding: '0.5rem', borderRadius: '6px', fontSize: '0.9rem',
              background: isLogin === (i === 0) ? 'var(--primary)' : 'transparent',
              color: isLogin === (i === 0) ? '#fff' : 'var(--text-muted)',
              transition: 'all 0.2s'
            }}>{tab}</button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!isLogin && (
            <input
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              style={{
                background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '0.75rem 1rem',
                color: 'var(--text)', fontSize: '0.95rem', width: '100%'
              }}
            />
          )}
          <input
            placeholder="Email address"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: '8px', padding: '0.75rem 1rem',
              color: 'var(--text)', fontSize: '0.95rem', width: '100%'
            }}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            style={{
              background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: '8px', padding: '0.75rem 1rem',
              color: 'var(--text)', fontSize: '0.95rem', width: '100%'
            }}
          />

          {error && (
            <p style={{ color: 'var(--error)', fontSize: '0.85rem', textAlign: 'center' }}>
              {error}
            </p>
          )}

          <button onClick={handleSubmit} disabled={loading} style={{
            background: 'var(--primary)', color: '#fff',
            padding: '0.75rem', borderRadius: '8px',
            fontSize: '0.95rem', fontWeight: 500,
            opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s'
          }}>
            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  )
}
