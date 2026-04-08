// Javier Aquize - 20221547

'use server'

import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

async function getItems() {
  const cookieStore = await cookies()
  const data = cookieStore.get('carrito')?.value
  if (!data) return []
  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

async function guardarItems(items) {
  const cookieStore = await cookies()
  cookieStore.set('carrito', JSON.stringify(items), {
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function agregarAlCarrito(libroId) {
  const items = await getItems()
  const existente = items.find((i) => i.libroId === libroId)
  if (existente) {
    existente.cantidad += 1
  } else {
    items.push({ libroId, cantidad: 1 })
  }
  await guardarItems(items)
  revalidatePath('/carrito')
}

export async function quitarDelCarrito(libroId) {
  const items = await getItems()
  await guardarItems(items.filter((i) => i.libroId !== libroId))
  revalidatePath('/carrito')
}

export async function getCarrito() {
  return getItems()
}

// Server Actions del carrito. Guarda los items en una cookie del navegador.
// Incluye agregarAlCarrito, quitarDelCarrito y getCarrito.
