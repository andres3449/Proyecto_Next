// Javier Aquize - 20221547

import Image from 'next/image'
import { getPorSlug } from '@/lib/data'
import { notFound } from 'next/navigation'
import AgregarBtn from '@/components/AgregarBtn'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const libro = getPorSlug(slug)
  if (!libro) return {}
  return { title: `${libro.titulo} — BookStore` }
}

export default async function DetalleLibro({ params }) {
  const { slug } = await params
  const libro = getPorSlug(slug)

  if (!libro) notFound()

  return (
    <div className="flex flex-col md:flex-row gap-10">
      {libro.imagenUrl ? (
        <div className="w-full md:w-64 h-80 relative rounded-xl overflow-hidden flex-shrink-0">
          <Image src={libro.imagenUrl} alt={libro.titulo} fill className="object-cover" />
        </div>
      ) : (
        <div
          className="w-full md:w-64 h-80 rounded-xl flex-shrink-0 flex items-end p-6"
          style={{ background: `linear-gradient(135deg, ${libro.colorFondo}, ${libro.colorFondo}99)` }}
        >
          <div>
            <p className="text-white font-bold text-xl leading-tight">{libro.titulo}</p>
            <p className="text-white/80 text-sm mt-1">{libro.autor}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <span className="text-sm bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full w-fit">{libro.categoria}</span>
        <h1 className="text-3xl font-bold text-zinc-800">{libro.titulo}</h1>
        <p className="text-zinc-500">por {libro.autor}</p>
        <p className="text-amber-500 text-lg">{'★'.repeat(Math.round(libro.rating))} {libro.rating}</p>
        <p className="text-zinc-600 leading-relaxed">{libro.descripcion}</p>
        <p className="text-3xl font-bold text-indigo-600">${libro.precio}</p>
        <AgregarBtn libroId={libro.id} />
      </div>
    </div>
  )
}

// Página de detalle de un libro. Muestra la portada, descripción, rating,
// precio y botón para agregar al carrito. Si el libro tiene imagen la muestra,
// si no usa el gradiente de color.
