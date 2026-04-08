// Javier Aquize - 20221547

'use client'

import { useTransition, useState } from 'react'
import { agregarAlCarrito } from '@/actions/carrito'

export default function AgregarBtn({ libroId }) {
  const [pending, startTransition] = useTransition()
  const [cantidad, setCantidad] = useState(0)

  function handleClick() {
    startTransition(async () => {
      await agregarAlCarrito(libroId)
      setCantidad((c) => c + 1)
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="flex-1 flex items-center justify-center gap-2 text-sm bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700 disabled:opacity-50 transition-colors"
    >
      {pending ? '...' : cantidad === 0 ? 'Agregar' : (
        <>
          <span>En carrito</span>
          <span className="bg-white text-indigo-600 font-bold text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {cantidad}
          </span>
        </>
      )}
    </button>
  )
}

// Botón cliente para agregar al carrito. Muestra estado de carga y contador
// de cuántas veces se agregó el libro en la sesión actual.
