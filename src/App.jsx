import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import FilmsList from './pages/FilmsList'
import FilmForm from './pages/FilmForm'
import ActorsList from './pages/ActorsList'
import ActorForm from './pages/ActorForm'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/films" />} />

        {/* Películas */}
        <Route path="/films" element={<FilmsList />} />
        <Route path="/films/new" element={<FilmForm />} />
        <Route path="/films/edit/:id" element={<FilmForm />} />

        {/* Actores */}
        <Route path="/actors" element={<ActorsList />} />
        <Route path="/actors/new" element={<ActorForm />} />
        <Route path="/actors/edit/:id" element={<ActorForm />} />
      </Routes>
    </>
  )
}
