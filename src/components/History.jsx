export const History = ({ history }) => {
  if (!history || history.length === 0) return <p>No hay historial aún.</p>

  return (
    <div className='history-container mt-4'>
      <h2 className='font-bold mb-2'>Historial</h2>
      <ul className='space-y-2'>
        {history.map((item, index) => (
          <li key={index} className='p-2 border rounded'>
            <p><strong>Usuario:</strong> {item.prompt}</p>
            <p><strong>IA:</strong> {item.response}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
