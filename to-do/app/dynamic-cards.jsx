'use client'
import { useState } from 'react'
import Card from './card'

const personasBase = [
  { id: 1, nombre: 'Ana López', edad: 25, profesion: 'Diseñadora UX' },
  { id: 2, nombre: 'Carlos Méndez', edad: 30, profesion: 'Desarrollador Frontend' },
  { id: 3, nombre: 'Lucía Torres', edad: 27, profesion: 'Analista de Datos' }
]

const personasAleatorias = [
  { id: 4, nombre: 'Javier Ríos', edad: 35, profesion: 'Project Manager' },
  { id: 5, nombre: 'Mariana Cruz', edad: 29, profesion: 'QA Tester' },
  { id: 6, nombre: 'Pedro Sánchez', edad: 32, profesion: 'DevOps Engineer' },
  { id: 7, nombre: 'Laura Gómez', edad: 28, profesion: 'Data Scientist' }
]

export default function DynamicCards() {
  const [personas, setPersonas] = useState(personasBase)

  const agregarCard = () => {
    if (personas.length < personasBase.length + personasAleatorias.length) {
      const nuevaPersona = personasAleatorias[personas.length - personasBase.length]
      setPersonas([...personas, nuevaPersona])
    }
  }

  const removerUltimoCard = () => {
    if (personas.length > personasBase.length) {
      setPersonas(personas.slice(0, -1))
    }
  }

  return (
    <div style={{ margin: '20px 0' }}>
      <h2>Cards Dinámicas</h2>
      <button onClick={agregarCard} style={{ margin: '5px' }}>
        Agregar Card
      </button>
      <button onClick={removerUltimoCard} style={{ margin: '5px' }}>
        Remover Último Card
      </button>
      
      <div>
        {personas.map(persona => (
          <Card 
            key={persona.id}
            nombre={persona.nombre}
            edad={persona.edad}
            profesion={persona.profesion}
          />
        ))}
      </div>
    </div>
  )
}