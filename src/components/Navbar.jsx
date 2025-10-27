import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <header>
            <nav className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Sakila React</h2>
                <div>
                    <Link to="/films" className="btn">Películas</Link>
                    <Link to="/actors" className="btn">Actores</Link>
                </div>
            </nav>
        </header>
    )
}
