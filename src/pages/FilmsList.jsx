import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://laravelreactcrudsakila.test:81/api'
// const API_URL = 'http://127.0.0.1:8000/api'

export default function FilmsList() {
    const [films, setFilms] = useState([])
    const [languages, setLanguages] = useState({});
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            try {
                const [filmsRes, langsRes] = await Promise.all([
                    fetch(`${API_URL}/films`),
                    fetch(`${API_URL}/languages`),
                ])
                const [filmsData, langsData] = await Promise.all([
                    filmsRes.json(),
                    langsRes.json(),
                ])
                setFilms(filmsData)
                setLanguages(langsData)
            } catch (err) {
                console.error('Error cargando datos:', err)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    async function handleDelete(id) {
        if (!confirm('¿Eliminar esta película?')) return
        const res = await fetch(`${API_URL}/films/${id}`, { method: 'DELETE' })
        if (!res.ok) {
            const data = await res.json()
            alert(data.detalle || 'No se pudo eliminar')
            return
        }
        setFilms(films.filter(f => f.film_id !== id))
    }

    function getLanguageName(id) {
        const lang = languages.find(l => l.language_id === id)
        return lang ? lang.name : `ID ${id}`
    }

    if (loading) return <div className="container"><p>Cargando películas...</p></div>

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Películas</h2>
                <Link to="/films/new" className="btn btn-primary">Nueva</Link>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Título</th>
                        <th>Año</th>
                        <th>Idioma</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {films.map(f => (
                        <tr key={f.film_id}>
                            <td>{f.film_id}</td>
                            <td>{f.title}</td>
                            <td>{f.release_year}</td>
                            <td>{getLanguageName(f.language_id)}</td>
                            <td>
                                <Link to={`/films/edit/${f.film_id}`} className="btn btn-warning">Editar</Link>
                                <button className="btn btn-danger" onClick={() => handleDelete(f.film_id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
