import { sumarDias } from '../domain/fechas.js';

export function crearSeed(hoy) {
  const en = (dias) => sumarDias(hoy, dias);

  return {
    COSAS1: [
      { id: 'X1', CAMPO: 'valor' },
    ],
    COSAS2: [
      { id: 'Y1', CAMPO: 'valor', vence: en(5) },
    ],
  };
}

```