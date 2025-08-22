import { useAppContext } from './AppContext'

const HistoryLogger = () => {
  const { state, dispatch } = useAppContext()

  const addEntry = () => {
    dispatch({ type: 'ADD_HISTORY', payload: 'Nueva acción registrada' })
  }

  return (
    <div>
      <h2>Historial de acciones:</h2>
      <button onClick={addEntry}>Agregar al historial</button>
      <ul>
        {state.history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <p>Loading: {state.loading ? 'Sí' : 'No'}</p>
    </div>
  )
}

export default HistoryLogger
