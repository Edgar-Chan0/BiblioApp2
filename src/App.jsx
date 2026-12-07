import { useEffect, useState } from 'react';
import { crearSeed } from './data/seed.js';
import { hoyISO } from './domain/fechas.js';
import { reservarLibro } from './domain/prestamos.js';
import {
  cargarPrestamos,
  guardarPrestamos,
  limpiarPrestamos,
} from './domain/storage.js';
import Boton from './components/Boton.jsx';
import FormReserva from './components/FormReserva.jsx';
import Prestamos from './components/prestamos.jsx';

const USUARIO = 'ana';

export default function App({ hoy = hoyISO() }) {
  const semilla = crearSeed(hoy);
  const [prestamos, setPrestamos] = useState(() =>
    cargarPrestamos(semilla.prestamos)
  );

  useEffect(() => {
    guardarPrestamos(prestamos);
  }, [prestamos]);

  const datos = { ...semilla, prestamos };

  function reservar(libroId) {
    setPrestamos((prev) =>
      reservarLibro(prev, { libroId, usuario: USUARIO, hoy })
    );
  }

  function restablecer() {
    limpiarPrestamos();
    setPrestamos(crearSeed(hoy).prestamos);
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-fondo text-texto">
      <header className="flex items-center justify-between bg-primario p-4 text-fondo">
        <h1 className="text-xl font-bold">BiblioApp</h1>
        <Boton
          variante="suave"
          type="button"
          onClick={restablecer}
          className="bg-fondo text-primario"
        >
          Restablecer
        </Boton>
      </header>
      <main className="flex-1 p-4">
        <FormReserva libros={datos.libros} onReservar={reservar} />
        <Prestamos datos={datos} usuario={USUARIO} />
      </main>
    </div>
  );
}