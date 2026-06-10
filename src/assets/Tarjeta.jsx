import React from 'react'

function Tarjeta({ informacion }) {

  return (

      <div className='contenedor'>
      

        {informacion.map((pokemon) => (

          <div className='TarjeticasDiv'>
            <div key={pokemon.id}>

              <h2>
                #{pokemon.id} - {pokemon.name}
              </h2>

              <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
              />

            </div>

          </div>

        ))}



      </div>

  )

}

export default Tarjeta