'use client'
import { useState } from 'react'

export default function Contador() {
  const [contador, setContador] = useState(0)
  const incrementar = () => setContador(contador + 1)
  const decrementar = () => setContador(contador - 1)
  const reiniciar = () => setContador(0)

  return (
    <div>
      <h1>Contador</h1>
      <p>Valor actual: {contador}</p>
      <button onClick={incrementar}>+1</button>
      <button onClick={decrementar}>-1</button>
      <button onClick={reiniciar}>Reiniciar</button>
    </div>
  )
}