import React, { useState, useEffect } from 'react'
import Tarjeta from './assets/Tarjeta.jsx'

function App() {

  const [pokemons, setPokemons] = useState([])
  const [busqueda, setBusqueda] = useState("")
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {

    fetch("https://pokeapi.co/api/v2/pokemon?limit=34")

      .then((res) => res.json())

      .then(async (data) => {

        const pokemonsDetails = await Promise.all(

          data.results.map(async (pokemon) => {

            const res = await fetch(pokemon.url)

            return await res.json()

          })

        )

        setPokemons(pokemonsDetails)

        setCargando(false)

      })

      .catch(() => {

        setError("Ocurrió un problema")
        setCargando(false)

      })

  }, [])

  // Filtrar Pokémon
  const pokemonsFiltrados = pokemons.filter((pokemon) =>

    pokemon.name
      .toLowerCase()
      .includes(busqueda.toLowerCase())

  )

  if (cargando) return <h1>Cargando...</h1>

  if (error) return <h1>{error}</h1>

  return (

    <div>

      <input type="text" placeholder="Buscar Pokémon" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}/>
      <h1>Pokedex</h1>
      <Tarjeta informacion={pokemonsFiltrados} />

    </div>

  )

}

export default App