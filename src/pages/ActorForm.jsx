import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Popup from '../components/Popup'

const API_URL = 'http://laravelreactcrudsakila.test:81/api'
// const API_URL = 'http://127.0.0.1:8000/api'

export default function ActorForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [actor, setActor] = useState({ first_name: '', last_name: '' })
    const [isLoading, setIsLoading] = useState(false)
    const [popupMessage, setPopupMessage] = useState('');


    useEffect(() => {
        if (!id) return;

        setIsLoading(true);
        fetch(`${API_URL}/actors/${id}`)
            .then(res => res.json())
            .then(data => setActor(data))
            .catch(err => console.error("Error cargando actor:", err))
            .finally(() => setIsLoading(false));
    }, [id]);



    function handleChange(e) {
        setActor({ ...actor, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setIsLoading(true)

        const method = id ? 'PUT' : 'POST'
        const url = id ? `${API_URL}/actors/${id}` : `${API_URL}/actors`

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(actor),
            })

            if (!res.ok) {
                const err = await res.json()
                alert(err.detalle || 'Error al guardar')
            } else {
                setPopupMessage(id ? 'Actor actualizado con éxito' : 'Actor creado con éxito');
                setTimeout(() => {
                    setPopupMessage('');
                    navigate('/actors');
                }, 1800);
            }

        } catch (err) {
            alert('Error de red' + err)
        } finally {
            setIsLoading(false)
        }

    }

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
            <h2>{id ? 'Editar actor' : 'Nuevo actor'}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nombre</label>
                    <input
                        type="text"
                        name="first_name"
                        value={actor.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Apellido</label>
                    <input
                        type="text"
                        name="last_name"
                        value={actor.last_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button className="btn btn-primary">{id ? 'Actualizar' : 'Guardar'}</button>
            </form>
            <Popup message={popupMessage} onClose={() => setPopupMessage('')} />
        </div>
    )
}
