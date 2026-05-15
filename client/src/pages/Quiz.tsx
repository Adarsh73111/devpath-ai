import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { learnAPI } from '../api'

interface Question {
  id: string
  question: string
  options: string[]
  correctIndex: number
}

export default function Quiz() {
  const location = useLocation()
  const navigate = useNavigate()
  const [topic, setTopic] = useState((location.state as any)?.topic || '')
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [current, setCurrent] = useState(0)

  const generateQuiz = async () => {
    if (!topic.trim()) return
    setLoading(true)
    setSubmitted(false)
    setAnswers([])
    setCurrent(0)
    try {
      const res = await learnAPI.quiz(topic)
      setQuestions(res.data.data.questions)
    } catch {
      alert('Failed to generate quiz')
    } finally {
      setLoading(false)
    }
  }

  const selectAnswer = (idx: number) => {
    if (submitted) return
    const updated = [...answers]
    updated[current] = idx
    setAnswers(updated)
  }

  const score = questions.reduce((acc, q, i) =>
    answers[i] === q.correctIndex ? acc + 1 : acc, 0)

  return (
    <div style={{ minHeight: '100vh' }}>
      <nav style={{
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
        padding: '1rem 2rem', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center'
      }}>
        <button onClick={() => navigate('/learn')} style={{
          background: 'transparent', border: 'none',
          color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex',
          alignItems: 'center', gap: '0.5rem'
        }}>← Back to Learn</button>
        <span style={{ fontWeight: 600 }}>📝 Quiz Mode</span>
        <div />
      </nav>

      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1rem' }}>
        {questions.length === 0 ? (
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '2rem'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Generate a Quiz</h2>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                placeholder="Topic e.g. TypeScript Generics"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && generateQuiz()}
                style={{
                  flex: 1, background: 'var(--bg)',
                  border: '1px solid var(--border)', borderRadius: '8px',
                  padding: '0.75rem 1rem', color: 'var(--text)', fontSize: '0.95rem'
                }}
              />
              <button onClick={generateQuiz} disabled={loading} style={{
                background: 'var(--primary)', color: '#fff',
                padding: '0.75rem 1.5rem', borderRadius: '8px', fontSize: '0.95rem'
              }}>
                {loading ? '⏳...' : '⚡ Generate'}
              </button>
            </div>
          </div>
        ) : submitted ? (
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '2rem', textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
              {score >= 4 ? '🏆' : score >= 3 ? '👍' : '📚'}
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>
              {score}/{questions.length} Correct
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              {score >= 4 ? 'Excellent! You really know this topic.' :
               score >= 3 ? 'Good job! A bit more practice and you\'ll master it.' :
               'Keep studying! Review the topic and try again.'}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={generateQuiz} style={{
                background: 'var(--primary)', color: '#fff',
                padding: '0.6rem 1.2rem', borderRadius: '8px'
              }}>Try Again</button>
              <button onClick={() => navigate('/learn')} style={{
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--text)', padding: '0.6rem 1.2rem', borderRadius: '8px'
              }}>Back to Learn</button>
            </div>
          </div>
        ) : (
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '16px', padding: '2rem'
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem'
            }}>
              <span>{topic}</span>
              <span>Question {current + 1} of {questions.length}</span>
            </div>

            {/* Progress bar */}
            <div style={{
              background: 'var(--bg)', borderRadius: '99px',
              height: '4px', marginBottom: '2rem'
            }}>
              <div style={{
                background: 'var(--primary)', borderRadius: '99px',
                height: '100%', width: `${((current + 1) / questions.length) * 100}%`,
                transition: 'width 0.3s'
              }} />
            </div>

            <h3 style={{ marginBottom: '1.5rem', lineHeight: 1.5 }}>
              {questions[current].question}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {questions[current].options.map((opt, i) => (
                <button key={i} onClick={() => selectAnswer(i)} style={{
                  background: answers[current] === i ? 'var(--primary)' : 'var(--bg)',
                  border: `1px solid ${answers[current] === i ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: '8px', padding: '0.9rem 1rem',
                  color: answers[current] === i ? '#fff' : 'var(--text)',
                  textAlign: 'left', fontSize: '0.9rem', transition: 'all 0.15s'
                }}>{opt}</button>
              ))}
            </div>

            <div style={{
              display: 'flex', justifyContent: 'space-between',
              marginTop: '1.5rem'
            }}>
              <button
                onClick={() => setCurrent(c => Math.max(0, c - 1))}
                disabled={current === 0}
                style={{
                  background: 'transparent', border: '1px solid var(--border)',
                  color: current === 0 ? 'var(--text-muted)' : 'var(--text)',
                  padding: '0.6rem 1.2rem', borderRadius: '8px'
                }}>← Prev</button>

              {current < questions.length - 1 ? (
                <button
                  onClick={() => setCurrent(c => c + 1)}
                  disabled={answers[current] === undefined}
                  style={{
                    background: 'var(--primary)', color: '#fff',
                    padding: '0.6rem 1.2rem', borderRadius: '8px',
                    opacity: answers[current] === undefined ? 0.5 : 1
                  }}>Next →</button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  disabled={answers.length < questions.length}
                  style={{
                    background: 'var(--success)', color: '#fff',
                    padding: '0.6rem 1.2rem', borderRadius: '8px',
                    opacity: answers.length < questions.length ? 0.5 : 1
                  }}>Submit Quiz ✓</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
