import { useEffect, useState } from 'react'
import LoginForm from './LoginForm'
import QuizEditor from './QuizEditor'


type Quiz = {
  id: number
  title: string
  description: string | null
  _count: { questions: number }
}

function App() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [error, setError] = useState<string | null>(null)

  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [refreshCount, setRefreshCount] = useState(0)

  function handleLogin(newToken: string) {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  useEffect(() => {
    fetch('/api/quizzes')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load quizzes')
        }
        return response.json()
      })
      .then((data: Quiz[]) => setQuizzes(data))
      .catch((err: Error) => setError(err.message))
  }, [refreshCount])

  return (
    <main className="page">
      <h1>CodeQuiz Live</h1>
      <p className="muted">Practice interview questions together.</p>

            {token ? (
        <>
          <p>
            You are logged in as host.{' '}
            <button onClick={handleLogout}>Log out</button>
          </p>
          <QuizEditor
            token={token}
            onCreated={() => setRefreshCount(refreshCount + 1)}
            onLogout={handleLogout}
          />
        </>
      ) : (

        <LoginForm onLogin={handleLogin} />
      )}

      {error && <p className="error">{error}</p>}

      <ul className="quiz-list">
        {quizzes.map((quiz) => (
          <li key={quiz.id} className="quiz-card">
            <h2>{quiz.title}</h2>
            <p className="muted">{quiz.description}</p>
            <p>{quiz._count.questions} questions</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
