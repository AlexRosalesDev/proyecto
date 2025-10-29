import Card from "./card";
import Contador from "./contador";
import DynamicCards from "./dynamic-cards";
import Pokemones from "./pokemones";
import StarWars from "./starwars";

const personas = [
  { id: 1, nombre: 'Ana López', edad: 25, profesion: 'Diseñadora UX' },
  { id: 2, nombre: 'Carlos Méndez', edad: 30, profesion: 'Desarrollador Frontend' },
  { id: 3, nombre: 'Lucía Torres', edad: 27, profesion: 'Analista de Datos' },
  { id: 4, nombre: 'Javier Ríos', edad: 35, profesion: 'Project Manager' },
  { id: 5, nombre: 'Mariana Cruz', edad: 29, profesion: 'QA Tester' }
]

export default function Home() {
  return (
    <>
      <h1>Hola UAB</h1>
      
      <h2>Cards Estáticos</h2>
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

      <Contador />
      <DynamicCards />
      <Pokemones />
      <StarWars />
    </>
  );
}