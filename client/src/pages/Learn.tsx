import { useState } from 'react'
import { learnAPI } from '../api'
import { useNavigate } from 'react-router-dom'

type Difficulty = 'beginner' | 'intermediate' | 'advanced'

interface Session {
  topic: string
  difficulty: Difficulty
  explanation: string
  codeExamples: string[]
}

export default function Learn() {
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLearn = async () => {
    if (!topic.trim()) return
    setError('')
    setLoading(true)
    setSession(null)
    try {
      const res = await learnAPI.explain(topic, difficulty)
      setSession(res.data.data)
    } catch (err: any) {
      setError(err.response?.data?.error || 'AI request failed')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.clear()
    navigate('/')
  }

  const diffColors: Record<Difficulty, string> = {
    beginner: '#4caf7d',
    intermediate: '#f0a500',
    advanced: '#e05c5c'
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.3rem' }}>🧠</span>
          <span style={{ fontWeight: 600 }}>DevPath AI</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Hey, {user.name?.split(' ')[0]}!
          </span>
          <button onClick={() => navigate('/quiz')} style={{
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--text)', padding: '0.4rem 0.9rem',
            borderRadius: '6px', fontSize: '0.85rem'
          }}>Quiz</button>
          <button onClick={() => navigate('/progress')} style={{
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--text)', padding: '0.4rem 0.9rem',
            borderRadius: '6px', fontSize: '0.85rem'
          }}>Progress</button>
          <button onClick={logout} style={{
            background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--text-muted)', padding: '0.4rem 0.9rem',
            borderRadius: '6px', fontSize: '0.85rem'
          }}>Logout</button>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
        {/* Search box */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: '16px', padding: '2rem', marginBottom: '2rem'
        }}>
          <h2 style={{ marginBottom: '0.5rem', fontSize: '1.3rem' }}>
            What do you want to learn today?
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Type any programming concept and get an instant AI explanation
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              placeholder="e.g. TypeScript Generics, React Hooks, REST APIs..."
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLearn()}
              style={{
                flex: 1, minWidth: '200px',
                background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '0.75rem 1rem',
                color: 'var(--text)', fontSize: '0.95rem'
              }}
            />
            <select
              value={difficulty}
              onChange={e => setDifficulty(e.target.value as Difficulty)}
              style={{
                background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '0.75rem 1rem',
                color: 'var(--text)', fontSize: '0.9rem'
              }}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button onClick={handleLearn} disabled={loading} style={{
              background: 'var(--primary)', color: '#fff',
              padding: '0.75rem 1.5rem', borderRadius: '8px',
              fontSize: '0.95rem', fontWeight: 500,
              opacity: loading ? 0.7 : 1
            }}>
              {loading ? '⏳ Thinking...' : '⚡ Explain'}
            </button>
          </div>

          {/* Quick topics */}
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['TypeScript Generics', 'React Hooks', 'Async/Await', 'REST APIs', 'JWT Auth'].map(t => (
              <button key={t} onClick={() => setTopic(t)} style={{
                background: 'var(--bg)', border: '1px solid var(--border)',
                color: 'var(--text-muted)', padding: '0.3rem 0.75rem',
                borderRadius: '99px', fontSize: '0.8rem'
              }}>{t}</button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            background: '#2a1515', border: '1px solid var(--error)',
            borderRadius: '8px', padding: '1rem', marginBottom: '1rem',
            color: 'var(--error)', fontSize: '0.9rem'
          }}>{error}</div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧠</div>
            <p>AI is generating your explanation...</p>
          </div>
        )}

        {/* Result */}
        {session && (
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '2rem'
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: '1.5rem'
            }}>
              <h2 style={{ fontSize: '1.3rem' }}>{session.topic}</h2>
              <span style={{
                background: diffColors[session.difficulty] + '22',
                color: diffColors[session.difficulty],
                padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.8rem'
              }}>{session.difficulty}</span>
            </div>

            <p style={{ lineHeight: 1.8, marginBottom: '1.5rem', color: '#ccc' }}>
              {session.explanation}
            </p>

            {session.codeExamples?.length > 0 && (
              <div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-muted)' }}>
                  Code Examples
                </h3>
                {session.codeExamples.map((ex, i) => (
                  <pre key={i} style={{
                    background: 'var(--bg)', border: '1px solid var(--border)',
                    borderRadius: '8px', padding: '1rem', marginBottom: '0.75rem',
                    overflowX: 'auto', fontSize: '0.85rem', lineHeight: 1.6,
                    color: '#a8d8a8', whiteSpace: 'pre-wrap', wordBreak: 'break-word'
                  }}>{ex}</pre>
                ))}
              </div>
            )}

            <div style={{
              display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap'
            }}>
              <button onClick={() => navigate('/quiz', { state: { topic: session.topic } })}
                style={{
                  background: 'var(--primary)', color: '#fff',
                  padding: '0.6rem 1.2rem', borderRadius: '8px', fontSize: '0.9rem'
                }}>
                📝 Take Quiz on this topic
              </button>
              <button onClick={handleLearn} style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text)', padding: '0.6rem 1.2rem',
                borderRadius: '8px', fontSize: '0.9rem'
              }}>
                🔄 Regenerate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
