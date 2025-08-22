import { useAppContext } from './AppContext'

const ThemeSwitcher = () => {
  const { state, dispatch } = useAppContext()

  const toggleTheme = () => {
    dispatch({
      type: 'SET_LOADING', // opcional, si quieres mostrar un loading mientras cambia el tema
      payload: true,
    })
    dispatch({
      type: 'ADD_HISTORY',
      payload: `Tema cambiado de ${state.theme || 'light'}`,
    })
    // Cambiar tema real (simulado)
    dispatch({
      type: 'SET_LOADING',
      payload: false,
    })
  }

  return (
    <div>
      <p>Tema actual: {state.theme || 'light'}</p>
      <button onClick={toggleTheme}>Cambiar tema</button>
    </div>
  )
}

export default ThemeSwitcher
