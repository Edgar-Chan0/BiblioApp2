export function prestamosActivos(prestamos, usuario) {
  return prestamos.filter((p) => p.usuario === usuario && !p.devuelto);
}

import { sumarDias } from './fechas.js';

const PLAZO_DIAS = 7; 

export function prestamosActivos(prestamos, usuario) {
  return prestamos.filter((p) => p.usuario === usuario && !p.devuelto);
}

export function reservarLibro(prestamos, { libroId, usuario, hoy }) {
  const nuevo = {
    id: `P${Date.now()}`,
    libroId,
    usuario,
    vence: sumarDias(hoy, PLAZO_DIAS),
    devuelto: false,
  };

  return [...prestamos, nuevo];
}