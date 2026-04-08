// Javier Aquize - 20221547

import { crearLibro } from '@/actions/libros'

const categorias = ['Clásico', 'Moderno', 'Ciencia', 'Filosofía', 'Tecnología', 'Manga']

export default function AdminPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold text-zinc-800 mb-8">Agregar libro</h1>

      <form action={crearLibro} className="flex flex-col gap-4">
        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Título</label>
          <input name="titulo" required className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        </div>

        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Autor</label>
          <input name="autor" required className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-sm text-zinc-600 mb-1 block">Precio ($)</label>
            <input name="precio" type="number" step="0.01" min="0" required className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
          <div className="flex-1">
            <label className="text-sm text-zinc-600 mb-1 block">Rating (1-5)</label>
            <input name="rating" type="number" step="0.1" min="1" max="5" required className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
        </div>

        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Categoría</label>
          <select name="categoria" className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {categorias.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Descripción</label>
          <textarea name="descripcion" required rows={4} className="w-full border border-zinc-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
        </div>

        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Color de portada</label>
          <div className="flex items-center gap-3">
            <input name="colorFondo" type="color" defaultValue="#6366f1" className="h-10 w-20 rounded cursor-pointer border border-zinc-300" />
            <span className="text-xs text-zinc-400">Elige el color del fondo de la portada</span>
          </div>
        </div>

        <div>
          <label className="text-sm text-zinc-600 mb-1 block">Imagen de portada (opcional)</label>
          <input name="imagen" type="file" accept="image/*" className="w-full text-sm text-zinc-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100" />
        </div>

        <div className="flex items-center gap-2">
          <input name="destacado" type="checkbox" id="destacado" className="w-4 h-4 accent-indigo-600" />
          <label htmlFor="destacado" className="text-sm text-zinc-600">Mostrar en destacados (home)</label>
        </div>

        <button type="submit" className="bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
          Agregar libro
        </button>
      </form>
    </div>
  )
}

// Página de administración. Formulario para agregar un libro nuevo con título,
// autor, precio, rating, categoría, descripción, color de portada e imagen opcional.
