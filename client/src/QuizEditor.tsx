import { useState } from 'react'
import type { FormEvent } from 'react'

const categories = ['iOS', 'JavaScript', 'TypeScript', 'React', 'Node', 'SQL', 'Git']

type QuestionDraft = {
  text: string
  codeExample: string
  options: string[]
  correctIndex: number
  category: string
}

function emptyQuestion(): QuestionDraft {
  return {
    text: '',
    codeExample: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    category: 'iOS',
  }
}

type Props = {
  token: string
  onCreated: () => void
  onLogout: () => void
}

function QuizEditor({ token, onCreated, onLogout }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState<QuestionDraft[]>([emptyQuestion()])
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  function updateQuestion(index: number, changes: Partial<QuestionDraft>) {
    setQuestions(
      questions.map((question, i) => (i === index ? { ...question, ...changes } : question)),
    )
  }

  function updateOption(questionIndex: number, optionIndex: number, value: string) {
    const options = questions[questionIndex].options.map((option, i) =>
      i === optionIndex ? value : option,
    )
    updateQuestion(questionIndex, { options })
  }

  function addQuestion() {
    setQuestions([...questions, emptyQuestion()])
  }

  function removeQuestion(index: number) {
    setQuestions(questions.filter((_, i) => i !== index))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setMessage(null)

    const response = await fetch('/api/quizzes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description: description || undefined,
        questions: questions.map((question) => ({
          ...question,
          codeExample: question.codeExample || undefined,
        })),
      }),
    })

    if (response.status === 401) {
      onLogout()
      return
    }

    const data = await response.json()

    if (!response.ok) {
      setError(data.error)
      return
    }

    setTitle('')
    setDescription('')
    setQuestions([emptyQuestion()])
    setMessage(`Quiz "${data.title}" was created`)
    onCreated()
  }

  return (
    <form className="editor" onSubmit={handleSubmit}>
      <h2>New quiz</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        placeholder="Description (optional)"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      {questions.map((question, questionIndex) => (
        <fieldset key={questionIndex} className="question">
          <legend>Question {questionIndex + 1}</legend>
          <textarea
            placeholder="Question text"
            value={question.text}
            onChange={(event) => updateQuestion(questionIndex, { text: event.target.value })}
          />
          <textarea
            className="code"
            placeholder="Code example (optional)"
            value={question.codeExample}
            onChange={(event) => updateQuestion(questionIndex, { codeExample: event.target.value })}
          />

          {question.options.map((option, optionIndex) => (
            <label key={optionIndex} className="option">
              <input
                type="radio"
                name={`correct-${questionIndex}`}
                checked={question.correctIndex === optionIndex}
                onChange={() => updateQuestion(questionIndex, { correctIndex: optionIndex })}
              />
              <input
                placeholder={`Option ${optionIndex + 1}`}
                value={option}
                onChange={(event) => updateOption(questionIndex, optionIndex, event.target.value)}
              />
            </label>
          ))}

          <select
            value={question.category}
            onChange={(event) => updateQuestion(questionIndex, { category: event.target.value })}
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          {questions.length > 1 && (
            <button type="button" onClick={() => removeQuestion(questionIndex)}>
              Remove question
            </button>
          )}
        </fieldset>
      ))}

      <button type="button" onClick={addQuestion}>
        Add question
      </button>
      <button type="submit">Save quiz</button>

      {error && <p className="error">{error}</p>}
      {message && <p>{message}</p>}
    </form>
  )
}

export default QuizEditor