import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { learnAPI } from '../api'

interface ProgressData {
  topicsStudied: string[]
  totalQuizzes: number
  lastActiveAt: string
}

export default function Progress() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState<ProgressData | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const progressRes = await learnAPI.getProgress()
        const data = progressRes.data.data
        setProgress(data)

        if (data.topicsStudied?.length > 0) {
          const suggestRes = await learnAPI.suggest(data.topicsStudied)
          setSuggestions(suggestRes.data.data.suggestions)
        } else {
          setSuggestions(['TypeScript Generics', 'React Hooks', 'REST APIs'])
        }
      } catch {
        setProgress({ topicsStudied: [], totalQuizzes: 0, lastActiveAt: '' })
        setSuggestions(['TypeScript Generics', 'React Hooks', 'REST APIs'])
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const stats = [
    { label: 'Topics Studied', value: progress?.topicsStudied?.length || 0, icon: '📚' },
    { label: 'Current Streak', value: `${user.streak || 0} days`, icon: '🔥' },
    { label: 'Quizzes Taken', value: progress?.totalQuizzes || 0, icon: '📝' },
    { label: 'Status', value: 'Active', icon: '⭐' }
  ]

  return (
    <div style={{ minHeight: '100vh' }}>
      <nav style={{
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center'
      }}>
        <button onClick={() => navigate('/learn')} style={{
          background: 'transparent', border: 'none',
          color: 'var(--text-muted)', fontSize: '0.9rem'
        }}>← Back to Learn</button>
        <span style={{ fontWeight: 600 }}>📊 Your Progress</span>
        <div />
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
            <p>Loading your progress...</p>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1rem', marginBottom: '2rem'
            }}>
              {stats.map(s => (
                <div key={s.label} style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: '12px', padding: '1.25rem', textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{s.icon}</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    {s.value}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>Topics You've Studied</h3>
              {progress?.topicsStudied?.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  No topics yet — go learn something! 🚀
                </p>
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {[...new Set(progress?.topicsStudied || [])].map(t => (
                    <span key={t} style={{
                      background: 'var(--primary)22', color: 'var(--primary-light)',
                      padding: '0.35rem 0.85rem', borderRadius: '99px', fontSize: '0.85rem'
                    }}>{t}</span>
                  ))}
                </div>
              )}
            </div>

            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '16px', padding: '1.5rem'
            }}>
              <h3 style={{ marginBottom: '0.5rem' }}>What to Learn Next</h3>
              <p style={{
                color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem'
              }}>AI-powered suggestions based on your progress</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {suggestions.map((s, i) => (
                  <button key={s} onClick={() => navigate('/learn', { state: { topic: s } })}
                    style={{
                      background: 'var(--bg)', border: '1px solid var(--border)',
                      borderRadius: '10px', padding: '1rem',
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      color: 'var(--text)', textAlign: 'left'
                    }}>
                    <span style={{
                      background: 'var(--primary)', color: '#fff',
                      width: '28px', height: '28px', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.8rem', fontWeight: 600, flexShrink: 0
                    }}>{i + 1}</span>
                    <span style={{ flex: 1 }}>{s}</span>
                    <span style={{ color: 'var(--text-muted)' }}>→</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
