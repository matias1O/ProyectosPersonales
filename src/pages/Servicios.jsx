import { Link } from 'react-router-dom';

const SERVICIOS_MANICURE = [
  {
    id: 1,
    nombre: 'Rubber Base + Esmaltado',
    precio: '$18.000',
    duracion: '120 min',
    descripcion: 'Base niveladora liviana para uñas flexibles y cortas',
    incluye: ['Manicura rusa previa', 'Esmaltado en 1 o 2 tonos', 'Aceite de cutículas e hidratación'],
  },
  {
    id: 2,
    nombre: 'Kapping de Gel ',
    precio: '$22.000',
    duracion: '180 min',
    descripcion: 'Capa de gel sobre uña natural para darle fuerza e impedir que se quiebre',
    incluye: ['Limpieza profunda de cutículas', 'Nivelacion con gel', 'Esmaltado en 1 o 2 tonos', 'Manicure rusa previa'],
  },
  {
    id: 3,
    nombre: 'Extension Polygel',
    precio: '$30.000',
    duracion: '180 min',
    descripcion: 'Estructura construida para dar longitud y resistencia a la uña',
    incluye: ['Manicure rusa previa', 'Nivelación con gel', 'Esmaltado en 1 o 2 tonos', 'Desde 30.000 - varia según largo'],
  },
]
const EXTRAS = [
  {
    id: 4,
    nombre: 'Efectos',
    precio: '$1.000 x Uña',
    duracion: '10 min',
    descripcion: 'Efectos Especializado ',
    incluye: ['Espejo', 'Azúcar', 'Perlado', 'Efecto a Elección'],
  },
  {
    id: 5,
    nombre: 'Diseño Simple',
    precio: '$1.000 x Uña',
    duracion: '10 min',
    descripcion: 'Diseño Simples',
    incluye: ['Francesa', 'Lineas', 'Puntos', 'Diseño a Elección'],
  },
  {
    id: 6,
    nombre: 'Diseños Avanzados',
    precio: 'Desde $2.000',
    duracion: '30 min',
    descripcion: 'Diseño a mano alzada',
    incluye: ['Valor según complejidad', 'Asesoría de estilo y combinación de colores'],
  },
  {
    id: 7,
    nombre: 'Extensión por Uña',
    precio: '$4.000',
    duracion: '15 min',
    descripcion: '',
    incluye: [''],
  },
]
const RETIRO = [
  {
    id: 8,
    nombre: 'Retiro de gel/rubber sin nueva postura',
    precio: '$6.000',
    duracion: '30 min',
    descripcion: '',
    incluye: [''],
  },
  {
    id: 9,
    nombre: 'Retiro extensión sin nueva postura',
    precio: '$8.000',
    duracion: '45 min',
    descripcion: '',
    incluye: [''],
  },
];
  


function Servicios() {
  return (
    <div className="py-10 px-4 max-w-5xl mx-auto space-y-10">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-600">
        Servicios de Manicure 
        </h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Conoce cada servicio en detalle y reserva el que más se adapte a tu estilo.
        </p>
      </div>
      

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICIOS_MANICURE.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-800 leading-snug">{item.nombre}</h2>
                <span className="text-pink-600 font-extrabold text-lg shrink-0 ml-2">{item.precio}</span>
              </div>
              <span className="badge badge-sm badge-ghost text-gray-500 mb-3">⏱ {item.duracion}</span>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.descripcion}</p>
              
              <ul className="space-y-1.5 border-t border-gray-100 pt-3 mb-6">
                {item.incluye.map((inc, idx) => (
                  <li key={idx} className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="text-pink-500">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/reserva"
              className="btn btn-outline btn-secondary w-full rounded-2xl hover:text-white"
            >
              Agendar este servicio
            </Link>
          </div>
        ))}
      </div>

      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-600">
        Extras 
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXTRAS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-800 leading-snug">{item.nombre}</h2>
                <span className="text-pink-600 font-extrabold text-lg shrink-0 ml-2">{item.precio}</span>
              </div>
              <span className="badge badge-sm badge-ghost text-gray-500 mb-3">⏱ {item.duracion}</span>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.descripcion}</p>
              
              <ul className="space-y-1.5 border-t border-gray-100 pt-3 mb-6">
                {item.incluye.map((inc, idx) => (
                  <li key={idx} className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="text-pink-500">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/reserva"
              className="btn btn-outline btn-secondary w-full rounded-2xl hover:text-white"
            >
              Agendar este servicio
            </Link>
          </div>
        ))}
      </div>
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-600">
        Retiros 
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RETIRO.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all"
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-800 leading-snug">{item.nombre}</h2>
                <span className="text-pink-600 font-extrabold text-lg shrink-0 ml-2">{item.precio}</span>
              </div>
              <span className="badge badge-sm badge-ghost text-gray-500 mb-3">⏱ {item.duracion}</span>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.descripcion}</p>
              
              <ul className="space-y-1.5 border-t border-gray-100 pt-3 mb-6">
                {item.incluye.map((inc, idx) => (
                  <li key={idx} className="text-xs text-gray-500 flex items-center gap-2">
                    <span className="text-pink-500">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/reserva"
              className="btn btn-outline btn-secondary w-full rounded-2xl hover:text-white"
            >
              Agendar este servicio
            </Link>
          </div>
        ))}
      </div>
      

    </div>
  );
}

export default Servicios;
