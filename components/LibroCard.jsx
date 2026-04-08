// Javier Aquize - 20221547

import Link from 'next/link'
import Image from 'next/image'
import AgregarBtn from './AgregarBtn'

export default function LibroCard({ libro }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {libro.imagenUrl ? (
        <div className="h-44 relative">
          <Image src={libro.imagenUrl} alt={libro.titulo} fill className="object-cover" />
        </div>
      ) : (
        <div
          className="h-44 flex items-end p-4"
          style={{ background: `linear-gradient(135deg, ${libro.colorFondo}, ${libro.colorFondo}99)` }}
        >
          <div>
            <p className="text-white font-bold text-lg leading-tight">{libro.titulo}</p>
            <p className="text-white/80 text-sm">{libro.autor}</p>
          </div>
        </div>
      )}

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded-full">{libro.categoria}</span>
          <span className="text-sm text-amber-500">{'★'.repeat(Math.round(libro.rating))}</span>
        </div>
        <p className="text-2xl font-bold text-zinc-800">${libro.precio}</p>
        <div className="flex gap-2">
          <Link href={`/libros/${libro.slug}`} className="flex-1 text-center text-sm border border-zinc-200 rounded-lg py-2 hover:bg-zinc-50 transition-colors">
            Ver detalle
          </Link>
          <AgregarBtn libroId={libro.id} />
        </div>
      </div>
    </div>
  )
}

// Componente que muestra la tarjeta de un libro con portada, categoría, estrellas,
// precio y botones para ver detalle o agregar al carrito.
