// Javier Aquize - 20221547

import { Geist } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const geist = Geist({ subsets: ['latin'] })

export const metadata = {
  title: 'BookStore',
  description: 'Tu tienda de libros online',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={geist.className}>
      <body className="min-h-screen bg-zinc-50 flex flex-col">
        <nav className="bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-indigo-600">
            BookStore
          </Link>
          <div className="flex gap-6 text-sm text-zinc-600">
            <Link href="/libros" className="hover:text-indigo-600 transition-colors">Catálogo</Link>
            <Link href="/carrito" className="hover:text-indigo-600 transition-colors">Carrito</Link>
            <Link href="/admin" className="hover:text-indigo-600 transition-colors">+ Agregar libro</Link>
          </div>
        </nav>
        <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">{children}</main>
        <footer className="text-center text-sm text-zinc-400 py-6">© 2026 BookStore</footer>
      </body>
    </html>
  )
}

// Layout raíz de la aplicación. Contiene el navbar con los links de navegación
// y el footer. Se aplica a todas las páginas.
