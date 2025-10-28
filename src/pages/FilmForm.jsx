import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Popup from '../components/Popup'

const API_URL = 'http://laravelreactcrudsakila.test:81/api'
// const API_URL = 'http://127.0.0.1:8000/api'

export default function FilmForm() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [film, setFilm] = useState({ title: '', description: '', language_id: '' })
    const [languages, setLanguages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [popupMessage, setPopupMessage] = useState('');

    useEffect(() => {
        setIsLoading(true)
        fetch(`${API_URL}/languages`)
            .then(res => res.json())
            .then(data => setLanguages(data))
            .finally(() => setIsLoading(false))

        if (id) {
            setIsLoading(true)
            fetch(`${API_URL}/films/${id}`)
                .then(res => res.json())
                .then(data => setFilm(data))
                .finally(() => setIsLoading(false))
        }
    }, [id])

    function handleChange(e) {
        setFilm({ ...film, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setIsLoading(true) // empieza la carga

        const method = id ? 'PUT' : 'POST'
        const url = id ? `${API_URL}/films/${id}` : `${API_URL}/films`

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(film),
            })

            if (!res.ok) {
                const err = await res.json()
                alert(err.detalle || 'Error al guardar')
            } else {
                setPopupMessage(id ? 'Película actualizada con éxito' : 'Película creada con éxito');
                setTimeout(() => {
                    setPopupMessage('');
                    navigate('/films');
                }, 1800);
            }
        } catch (err) {
            alert('Error de red' + err)
        } finally {
            setIsLoading(false)
        }
    }

    // Mientras carga, mostrar mensaje o spinner
    if (isLoading) {
        return (
            <div className="container">
                <div className="loader">
                    <div className="spinner"></div>
                    <p>Cargando...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container">
            <h2>{id ? 'Editar película' : 'Nueva película'}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Título</label>
                    <input
                        type="text"
                        name="title"
                        value={film.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Descripción</label>
                    <textarea
                        name="description"
                        value={film.description || ''}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <div>
                    <label>Idioma</label>
                    <select
                        name="language_id"
                        value={film.language_id || ''}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Selecciona un idioma --</option>
                        {languages.map(l => (
                            <option key={l.language_id} value={l.language_id}>
                                {l.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? 'Guardando...' : id ? 'Actualizar' : 'Guardar'}
                </button>
            </form>
            <Popup message={popupMessage} onClose={() => setPopupMessage('')} />
        </div>
    )
}
