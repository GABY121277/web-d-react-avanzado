import { createContext, useReducer, useContext } from 'react'

// Crear contexto
const AppContext = createContext()

// Estado inicial
const initialState = {
  history: [],
  loading: false
}

// Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_HISTORY':
      return { ...state, history: [...state.history, action.payload] }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

// Proveedor de contexto
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

// Hook para usar contexto
export const UseAppContext = () => useContext(AppContext)
