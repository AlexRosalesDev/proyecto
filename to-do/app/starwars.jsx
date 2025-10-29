"use client";
import { useState, useEffect } from "react";

function StarWarsCard({ personaje }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3>{personaje.name}</h3>
      <p><strong>Altura:</strong> {personaje.height} cm</p>
      <p><strong>Peso:</strong> {personaje.mass} kg</p>
      <p><strong>Género:</strong> {personaje.gender}</p>
      <p><strong>Año de nacimiento:</strong> {personaje.birth_year}</p>
      <p><strong>Películas:</strong> {personaje.films.length}</p>
    </div>
  );
}

export default function StarWars() {
  const [personajes, setPersonajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtroGenero, setFiltroGenero] = useState('todos');
  const [orden, setOrden] = useState('nombre');

  useEffect(() => {
    const obtenerPersonajes = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://swapi.dev/api/people/");
        const data = await res.json();
        setPersonajes(data.results);
      } catch (error) {
        console.error("Error fetching Star Wars characters:", error);
      } finally {
        setLoading(false);
      }
    };
    
    obtenerPersonajes();
  }, []);

  // Filtrar y ordenar personajes
  const personajesFiltrados = personajes
    .filter(personaje => {
      if (filtroGenero === 'todos') return true;
      return personaje.gender === filtroGenero;
    })
    .sort((a, b) => {
      if (orden === 'nombre') {
        return a.name.localeCompare(b.name);
      } else if (orden === 'altura') {
        return parseInt(b.height) - parseInt(a.height);
      }
      return 0;
    });

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando personajes de Star Wars...</div>;
  }

  return (
    <div style={{ margin: '20px 0' }}>
      <h2>Star Wars API</h2>
      
      {/* Controles de filtro y orden */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <div>
          <label htmlFor="filtroGenero" style={{ marginRight: '5px' }}>Filtrar por género:</label>
          <select 
            id="filtroGenero"
            value={filtroGenero} 
            onChange={(e) => setFiltroGenero(e.target.value)}
            style={{ padding: '5px' }}
          >
            <option value="todos">Todos</option>
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
            <option value="n/a">Robot/Droide</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="orden" style={{ marginRight: '5px' }}>Ordenar por:</label>
          <select 
            id="orden"
            value={orden} 
            onChange={(e) => setOrden(e.target.value)}
            style={{ padding: '5px' }}
          >
            <option value="nombre">Nombre</option>
            <option value="altura">Altura (mayor a menor)</option>
          </select>
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '10px'
      }}>
        {personajesFiltrados.map((personaje, index) => (
          <StarWarsCard key={index} personaje={personaje} />
        ))}
      </div>
    </div>
  );
}