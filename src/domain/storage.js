const CLAVE_PRESTAMOS = 'biblioapp_prestamos_v1';

export function cargarPrestamos(valorPorDefecto = []) {
  try {
    const raw = window.localStorage.getItem(CLAVE_PRESTAMOS);
    if (!raw) return valorPorDefecto;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : valorPorDefecto;
  } catch (error) {
    return valorPorDefecto;
  }
}

export function guardarPrestamos(prestamos) {
  try {
    window.localStorage.setItem(CLAVE_PRESTAMOS, JSON.stringify(prestamos));
  } catch (error) {
    // Ignorar errores de cuota o entorno sin localStorage
  }
}

export function limpiarPrestamos() {
  try {
    window.localStorage.removeItem(CLAVE_PRESTAMOS);
  } catch (error) {
    // Ignorar errores de entorno
  }
}