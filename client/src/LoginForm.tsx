import { useState } from 'react'
import type { FormEvent } from 'react'

type Props = {
  onLogin: (token: string) => void
}

function LoginForm({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await response.json()

    if (!response.ok) {
      setError(data.error)
      return
    }

    onLogin(data.token)
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Host login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit">Log in</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default LoginForm