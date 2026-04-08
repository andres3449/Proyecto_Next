// Javier Aquize - 20221547

import Link from 'next/link'
import { getDestacados } from '@/lib/data'
import LibroCard from '@/components/LibroCard'

export default function Home() {
  const destacados = getDestacados()

  return (
    <div className="flex flex-col gap-12">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold text-zinc-800 mb-4">Descubre tu próximo libro favorito</h1>
        <p className="text-zinc-500 mb-6">Los mejores títulos al mejor precio</p>
        <Link href="/libros" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
          Ver catálogo
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-700 mb-6">Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {destacados.map((libro) => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </div>
      </section>
    </div>
  )
}

// Página de inicio. Muestra un hero con botón al catálogo y una sección
// con los libros marcados como destacados.
