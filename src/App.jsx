import SignupForm from './components/SignupForm'
import { AppProvider } from './context/AppContext.jsx'
import { History } from './components/History.jsx'
import { useOllama } from './hooks/useOllama.jsx'

export const App = () => {
  const { responses, sendPrompt, loading } = useOllama()

  return (
    <AppProvider>
      <main className='min-h-screen bg-gray-50 grid place-items-center p-6'>
        <div className='flex flex-col gap-8 w-full max-w-xl'>

          {/* Formulario de registro */}
          <SignupForm />

          {/* Clon ChatGPT */}
          <div className='chat-container bg-white p-4 rounded shadow-md'>
            <input
              type='text'
              id='prompt'
              placeholder='Escribe algo'
              className='border p-2 w-full mb-2 rounded'
            />
            <button
              onClick={() => {
                const prompt = document.getElementById('prompt').value
                sendPrompt(prompt)
              }}
              className='bg-blue-500 text-white px-4 py-2 rounded'
            >
              Enviar
            </button>

            {loading && <p>Cargando...</p>}

            <History history={responses} />
          </div>

        </div>
      </main>
    </AppProvider>
  )
}
