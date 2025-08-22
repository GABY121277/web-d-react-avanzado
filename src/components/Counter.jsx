import { useContext } from 'react'
import { AppContext } from './AppContext'

const Counter = () => {
  const { user, setUser } = useContext(AppContext)

  const login = () => {
    setUser({ name: 'Gladys', role: 'student' })
  }

  return (
    <div>
      <h2>Usuario: {user ? user.name : 'No hay usuario'}</h2>
      <button onClick={login}>Iniciar sesión</button>
    </div>
  )
}

export default Counter
