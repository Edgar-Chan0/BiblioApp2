export function prestamosActivos(prestamos, usuario) {
  return prestamos.filter((p) => p.usuario === usuario && !p.devuelto);
}