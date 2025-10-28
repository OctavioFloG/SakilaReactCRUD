import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://laravelreactcrudsakila.test:81/api'
// const API_URL = 'http://127.0.0.1:8000/api'

export default function ActorsList() {
  const [actors, setActors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/actors`)
      .then(res => res.json())
      .then(data => setActors(data))
      .catch(err => console.error('Error:', err))
      .finally(() => setLoading(false))
  }, [])

  async function handleDelete(id) {
    if (!confirm('¿Eliminar este actor?')) return
    const res = await fetch(`${API_URL}/actors/${id}`, { method: 'DELETE' })
    if (!res.ok) {
      const data = await res.json()
      alert(data.detalle || 'Error al eliminar actor')
      return
    }
    setActors(actors.filter(a => a.actor_id !== id))
  }

  if (loading) return <div className="container"><p>Cargando actores...</p></div>

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Actores</h2>
        <Link to="/actors/new" className="btn btn-primary">Nuevo actor</Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {actors.map(a => (
            <tr key={a.actor_id}>
              <td>{a.actor_id}</td>
              <td>{a.first_name}</td>
              <td>{a.last_name}</td>
              <td>
                <Link to={`/actors/edit/${a.actor_id}`} className="btn btn-warning">Editar</Link>
                <button onClick={() => handleDelete(a.actor_id)} className="btn btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
