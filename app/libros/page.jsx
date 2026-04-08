// Javier Aquize - 20221547

import { getTodos, buscar } from '@/lib/data'
import LibroCard from '@/components/LibroCard'

export default async function CatalogoPage({ searchParams }) {
  const { q } = await searchParams
  const libros = q ? buscar(q) : getTodos()

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-zinc-800">Catálogo</h1>

      <form className="flex gap-2 max-w-md">
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar por título, autor o categoría..."
          className="flex-1 border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
          Buscar
        </button>
      </form>

      {libros.length === 0 ? (
        <p className="text-zinc-500">No se encontraron libros para "{q}".</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {libros.map((libro) => (
            <LibroCard key={libro.id} libro={libro} />
          ))}
        </div>
      )}
    </div>
  )
}

// Página del catálogo. Muestra todos los libros en un grid.
// Si hay un parámetro de búsqueda en la URL, filtra los resultados.
