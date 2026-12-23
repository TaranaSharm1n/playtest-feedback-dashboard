import { useEffect, useState } from 'react'
import './App.css'

type HealthResponse = {
  status: string
}

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch('/api/health')

        if (!response.ok) {
          throw new Error(`Backend returned ${response.status}`)
        }

        const data: HealthResponse = await response.json()
        setBackendStatus(data.status)
      } catch {
        setBackendStatus('Could not connect')
      }
    }

    checkBackend()
  }, [])

  return (
    <main>
      <h1>Playtest Feedback Dashboard</h1>
      <p>Backend status: {backendStatus}</p>
    </main>
  )
}

export default App