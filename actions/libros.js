// Javier Aquize - 20221547

'use server'

import { writeFile } from 'fs/promises'
import { revalidatePath } from 'next/cache'
import { agregarLibro } from '@/lib/data'

export async function crearLibro(formData) {
  const titulo = formData.get('titulo')
  const autor = formData.get('autor')
  const precio = parseFloat(formData.get('precio'))
  const categoria = formData.get('categoria')
  const descripcion = formData.get('descripcion')
  const rating = parseFloat(formData.get('rating'))
  const colorFondo = formData.get('colorFondo')
  const destacado = formData.get('destacado') === 'on'
  const imagen = formData.get('imagen')

  const slug = titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  let imagenUrl = null
  if (imagen && imagen.size > 0) {
    const ext = imagen.name.split('.').pop()
    const buffer = Buffer.from(await imagen.arrayBuffer())
    await writeFile(`./public/portadas/${slug}.${ext}`, buffer)
    imagenUrl = `/portadas/${slug}.${ext}`
  }

  agregarLibro({
    id: Date.now().toString(),
    slug,
    titulo,
    autor,
    precio,
    categoria,
    descripcion,
    rating,
    colorFondo,
    destacado,
    imagenUrl,
  })

  revalidatePath('/')
  revalidatePath('/libros')
}

// Server Action para agregar un libro nuevo desde el formulario de admin.
// Si se sube una imagen, la guarda en public/portadas/ y registra la ruta en el libro.
