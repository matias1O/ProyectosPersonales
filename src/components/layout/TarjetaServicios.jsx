import { Link } from 'react-router-dom';

function TarjetaServicio({ item }) {
  return (
    <article className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
      <div>
        {/* Encabezado: Nombre + Precio */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-xl font-extrabold text-gray-900 leading-snug">
            {item.nombre}
          </h3>
          <span className="text-pink-600 font-extrabold text-lg whitespace-nowrap shrink-0">
            {item.precio}
          </span>
        </div>

        {/* Duración */}
        {item.duracion && (
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
              <span>⏱</span>
              <span>{item.duracion}</span>
            </span>
          </div>
        )}

        {/* Descripción */}
        {item.descripcion && (
          <p className="text-gray-600 text-sm pb-4 border-b border-gray-100 mb-4">
            {item.descripcion}
          </p>
        )}

        {/* Lista de ítems incluidos */}
        {item.incluye?.length > 0 && (
          <ul className="space-y-2 mb-6">
            {item.incluye.map((detalle, index) => (
              <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600">
                <span className="text-pink-500 font-bold leading-5">✓</span>
                <span>{detalle}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Botón inferior siempre alineado */}
      <Link
        to="/reserva"
        state={{ servicio: item }}
        className="mt-auto block w-full text-center py-3 px-4 rounded-2xl border border-pink-500 text-pink-600 font-semibold hover:bg-pink-600 hover:text-white transition-colors"
      >
        Agendar este servicio
      </Link>
    </article>
  );
}

export default TarjetaServicio;
