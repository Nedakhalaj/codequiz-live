import { useEffect, useState } from 'react'

type Quiz = {
  id: number
  title: string
  description: string | null
  _count: { questions: number }
}

function App() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [error, setError] = useState<string | null>(null)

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
  }, [])

  return (
    <main className="page">
      <h1>CodeQuiz Live</h1>
      <p className="muted">Practice interview questions together.</p>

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
