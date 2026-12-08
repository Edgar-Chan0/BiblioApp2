export function cargar(clave, valorInicial) {
  try {
    const texto = localStorage.getItem(clave)
    return texto === null ? valorInicial : JSON.parse(texto)
  } catch {
    return valorInicial
  }
}

export function guardar(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

export function borrar(clave) {
  localStorage.removeItem(clave)
}