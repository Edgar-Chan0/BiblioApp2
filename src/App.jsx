import { useState } from 'react'
import { crearSeed } from './data/seed.js'
import { cargar, guardar, borrar } from './data/storage.js'
import { hoyISO } from './domain/fechas.js'
import { reservarLibro, cancelarPrestamo } from './domain/prestamos.js'
import Boton from './components/Boton.jsx'
import FormReserva from './components/FormReserva.jsx'
import Prestamos from './components/prestamos.jsx'

const USUARIO = 'ana'

export default function App({ hoy = hoyISO() }) {
  const semilla = crearSeed(hoy)
  const [prestamos, setPrestamos] = useState(() =>
    cargar('prestamos', semilla.prestamos)
  )
  const datos = { ...semilla, prestamos }

  function actualizar(lista) {
    setPrestamos(lista)
    guardar('prestamos', lista)
  }

  function reservar(libroId) {
    actualizar(reservarLibro(prestamos, { libroId, usuario: USUARIO, hoy }))
  }

  function cancelar(id) {
    actualizar(cancelarPrestamo(prestamos, id))
  }

  function restablecer() {
    borrar('prestamos')
    setPrestamos(semilla.prestamos)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-fondo text-texto">
      <header className="bg-primario p-4 text-fondo">
        <h1 className="text-xl font-bold">BiblioApp</h1>
      </header>
      <main className="flex-1 p-4">
        <FormReserva libros={datos.libros} onReservar={reservar} />
        <Prestamos
          datos={datos}
          usuario={USUARIO}
          onCancelar={cancelar}
        />
        <div className="mt-6">
          <Boton variante="suave" onClick={restablecer}>
            Restablecer datos de ejemplo
          </Boton>
        </div>
      </main>
    </div>
  )
}
``