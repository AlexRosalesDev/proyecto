"use client";
import { useState, useEffect } from "react";

function PokemonCard({ pokemon }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '8px',
      textAlign: 'center',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <img 
        src={pokemon.imagen} 
        alt={pokemon.nombre}
        style={{ width: '96px', height: '96px' }}
      />
      <h3 style={{ textTransform: 'capitalize', margin: '8px 0' }}>
        {pokemon.nombre}
      </h3>
      <p style={{ color: '#666', margin: '0' }}>
        ID: #{pokemon.id}
      </p>
    </div>
  );
}

export default function Pokemones() {
  const [pokemones, setPokemones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const obtenerPokemones = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await res.json();
        
        const lista = [];
        for (const pokemon of data.results) {
          const detalleRes = await fetch(pokemon.url);
          const detalle = await detalleRes.json();
          lista.push({ 
            id: detalle.id, 
            nombre: detalle.name, 
            imagen: detalle.sprites.front_default 
          });
        }
        setPokemones(lista);
      } catch (error) {
        console.error("Error fetching pokemones:", error);
      } finally {
        setLoading(false);
      }
    };
    
    obtenerPokemones();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Cargando Pokémon...</div>;
  }

  return (
    <div style={{ margin: '20px 0' }}>
      <h2>Pokémon API</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '10px'
      }}>
        {pokemones.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  );
}