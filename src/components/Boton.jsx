const variantes = {
  primario: 'bg-primario text-fondo',
  peligro: 'bg-red-700 text-white',
  suave: 'border border-primario text-primario',
};

export default function Boton({ variante = 'primario', children, ...props }) {
  return (
    <button
      className={`min-h-11 rounded-lg px-4 font-semibold ${variantes[variante]}`}
      {...props}
    >
      {children}
    </button>
  );
}