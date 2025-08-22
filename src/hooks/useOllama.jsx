import { useState } from 'react'

export const useOllama = () => {
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(false)

  const sendPrompt = async (prompt) => {
    if (!prompt) return
    setLoading(true)
    try {
      const res = await fetch('http://localhost:5000/ollama', { // Ajusta tu endpoint
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      const data = await res.json()
      setResponses(prev => [...prev, { prompt, response: data.answer }])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return { responses, sendPrompt, loading }
}
