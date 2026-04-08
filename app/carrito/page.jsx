// Javier Aquize - 20221547

import Link from 'next/link'
import { getCarrito, quitarDelCarrito } from '@/actions/carrito'
import { getTodos } from '@/lib/data'

export default async function CarritoPage() {
  const items = await getCarrito()
  const todosLosLibros = getTodos()

  const itemsConLibro = items
    .map((item) => {
      const libro = todosLosLibros.find((l) => l.id === item.libroId)
      return libro ? { item, libro } : null
    })
    .filter(Boolean)

  const total = itemsConLibro.reduce((acc, { item, libro }) => acc + libro.precio * item.cantidad, 0)

  if (itemsConLibro.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400 text-xl mb-6">Tu carrito está vacío</p>
        <Link href="/libros" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
          Ver catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-zinc-800">Tu carrito</h1>

      <div className="flex flex-col gap-4">
        {itemsConLibro.map(({ item, libro }) => (
          <div key={item.libroId} className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm">
            <div
              className="w-14 h-14 rounded-lg flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${libro.colorFondo}, ${libro.colorFondo}99)` }}
            />
            <div className="flex-1">
              <p className="font-semibold text-zinc-800">{libro.titulo}</p>
              <p className="text-sm text-zinc-400">{libro.autor}</p>
            </div>
            <p className="text-zinc-600 text-sm">x{item.cantidad}</p>
            <p className="font-bold text-indigo-600">${(libro.precio * item.cantidad).toFixed(2)}</p>
            <form action={quitarDelCarrito.bind(null, item.libroId)}>
              <button className="text-sm text-red-400 hover:text-red-600 transition-colors">Quitar</button>
            </form>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center bg-white rounded-xl p-6 shadow-sm">
        <span className="text-lg font-semibold text-zinc-700">Total</span>
        <span className="text-2xl font-bold text-indigo-600">${total.toFixed(2)}</span>
      </div>
    </div>
  )
}

// Página del carrito. Lee los items de la cookie del navegador, los cruza con
// los datos de los libros y muestra la lista con cantidades, precios y el total.
