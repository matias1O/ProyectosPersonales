import TarjetaServicio from '../components/layout/TarjetaServicios';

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
          Conoce cada servicio en detalle y reserva el que más se adapte a tu
          estilo.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICIOS_MANICURE.map((item) => (
          <TarjetaServicio key={item.id} item={item} />
        ))}
      </div>

      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-600">
          Extras
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXTRAS.map((item) => (
          <TarjetaServicio key={item.id} item={item} />
        ))}
      </div>

      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-pink-600">
          Retiros
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RETIRO.map((item) => (
          <TarjetaServicio key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Servicios;
