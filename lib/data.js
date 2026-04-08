// Javier Aquize - 20221547

const libros = [
  { id: '1', slug: 'don-quijote', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', precio: 13.99, categoria: 'Clásico', descripcion: 'Considerada la primera novela moderna. Un hidalgo enloquece leyendo libros de caballería y sale a vivir aventuras imposibles.', rating: 4.7, colorFondo: '#b45309', destacado: true },
  { id: '2', slug: 'crimen-y-castigo', titulo: 'Crimen y Castigo', autor: 'Fiódor Dostoyevski', precio: 15.50, categoria: 'Clásico', descripcion: 'Un estudiante comete un asesinato creyendo estar por encima de la moral. La culpa y la redención lo consumen.', rating: 4.8, colorFondo: '#dc2626', destacado: false },
  { id: '3', slug: 'guerra-y-paz', titulo: 'Guerra y Paz', autor: 'León Tolstói', precio: 19.99, categoria: 'Clásico', descripcion: 'La épica novela rusa que sigue a varias familias aristocráticas durante las guerras napoleónicas.', rating: 4.7, colorFondo: '#1e40af', destacado: false },
  { id: '4', slug: 'hamlet', titulo: 'Hamlet', autor: 'William Shakespeare', precio: 9.99, categoria: 'Clásico', descripcion: 'El príncipe Hamlet busca vengar la muerte de su padre. La obra más famosa de Shakespeare.', rating: 4.6, colorFondo: '#4c1d95', destacado: false },
  { id: '5', slug: 'la-divina-comedia', titulo: 'La Divina Comedia', autor: 'Dante Alighieri', precio: 14.99, categoria: 'Clásico', descripcion: 'Dante viaja por el infierno, el purgatorio y el paraíso. La obra cumbre de la literatura italiana medieval.', rating: 4.5, colorFondo: '#7f1d1d', destacado: false },
  { id: '6', slug: 'orgullo-y-prejuicio', titulo: 'Orgullo y Prejuicio', autor: 'Jane Austen', precio: 11.50, categoria: 'Clásico', descripcion: 'Elizabeth Bennet y el señor Darcy protagonizan uno de los romances más célebres de la literatura.', rating: 4.6, colorFondo: '#be185d', destacado: false },
  { id: '7', slug: '1984', titulo: '1984', autor: 'George Orwell', precio: 14.99, categoria: 'Clásico', descripcion: 'Un régimen totalitario controla cada pensamiento. Gran Hermano te observa.', rating: 4.9, colorFondo: '#1c1917', destacado: true },
  { id: '8', slug: 'el-principito', titulo: 'El Principito', autor: 'Antoine de Saint-Exupéry', precio: 10.99, categoria: 'Clásico', descripcion: 'Un niño de otro planeta recorre el universo y le enseña al mundo lo que realmente importa en la vida.', rating: 4.9, colorFondo: '#ec4899', destacado: true },
  { id: '9', slug: 'los-miserables', titulo: 'Los Miserables', autor: 'Victor Hugo', precio: 16.99, categoria: 'Clásico', descripcion: 'Jean Valjean busca redimirse en la Francia del siglo XIX. Justicia, amor y revolución.', rating: 4.7, colorFondo: '#991b1b', destacado: false },
  { id: '10', slug: 'cien-años-de-soledad', titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez', precio: 17.99, categoria: 'Moderno', descripcion: 'La saga de la familia Buendía en Macondo. Premio Nobel. La obra cumbre del realismo mágico latinoamericano.', rating: 4.9, colorFondo: '#d97706', destacado: true },
  { id: '11', slug: 'el-señor-de-los-anillos', titulo: 'El Señor de los Anillos', autor: 'J.R.R. Tolkien', precio: 29.99, categoria: 'Moderno', descripcion: 'La épica fantasía que definió un género. Frodo debe destruir el Anillo Único para salvar la Tierra Media.', rating: 4.9, colorFondo: '#365314', destacado: true },
  { id: '12', slug: 'el-hobbit', titulo: 'El Hobbit', autor: 'J.R.R. Tolkien', precio: 15.99, categoria: 'Moderno', descripcion: 'Bilbo Bolsón emprende una aventura con trece enanos para recuperar un tesoro custodiado por un dragón.', rating: 4.8, colorFondo: '#4d7c0f', destacado: false },
  { id: '13', slug: 'sapiens', titulo: 'Sapiens', autor: 'Yuval Noah Harari', precio: 21.50, categoria: 'Moderno', descripcion: 'La historia completa de la humanidad: cómo el Homo sapiens dominó el planeta y a qué costo.', rating: 4.7, colorFondo: '#f59e0b', destacado: false },
  { id: '14', slug: 'matar-un-ruiseñor', titulo: 'Matar un Ruiseñor', autor: 'Harper Lee', precio: 14.00, categoria: 'Moderno', descripcion: 'Atticus Finch defiende a un hombre negro injustamente acusado en el sur de los Estados Unidos.', rating: 4.8, colorFondo: '#92400e', destacado: false },
  { id: '15', slug: 'el-gran-gatsby', titulo: 'El Gran Gatsby', autor: 'F. Scott Fitzgerald', precio: 11.99, categoria: 'Moderno', descripcion: 'El sueño americano y su corrupción. Gatsby persigue a Daisy y una riqueza que nunca lo satisface.', rating: 4.3, colorFondo: '#0f766e', destacado: false },
  { id: '16', slug: 'el-nombre-del-viento', titulo: 'El Nombre del Viento', autor: 'Patrick Rothfuss', precio: 18.99, categoria: 'Moderno', descripcion: 'Kvothe, el mago más legendario de su época, narra su propia vida desde una posada.', rating: 4.8, colorFondo: '#6366f1', destacado: false },
  { id: '17', slug: 'cosmos', titulo: 'Cosmos', autor: 'Carl Sagan', precio: 18.00, categoria: 'Ciencia', descripcion: 'Un viaje por el universo que conecta la astronomía con la filosofía, la historia y el futuro de la humanidad.', rating: 4.8, colorFondo: '#1e3a5f', destacado: true },
  { id: '18', slug: 'breve-historia-del-tiempo', titulo: 'Breve Historia del Tiempo', autor: 'Stephen Hawking', precio: 16.00, categoria: 'Ciencia', descripcion: 'Hawking explica agujeros negros, el Big Bang y la naturaleza del tiempo para el lector común.', rating: 4.6, colorFondo: '#0369a1', destacado: false },
  { id: '19', slug: 'meditaciones', titulo: 'Meditaciones', autor: 'Marco Aurelio', precio: 9.99, categoria: 'Filosofía', descripcion: 'El diario personal del emperador romano. Un manual de estoicismo escrito sin intención de publicarse.', rating: 4.8, colorFondo: '#475569', destacado: false },
  { id: '20', slug: 'el-arte-de-la-guerra', titulo: 'El Arte de la Guerra', autor: 'Sun Tzu', precio: 10.99, categoria: 'Filosofía', descripcion: 'Escrito hace 2500 años. Sus lecciones sobre estrategia siguen siendo aplicadas en negocios y deportes.', rating: 4.3, colorFondo: '#78350f', destacado: false },
  { id: '21', slug: 'clean-code', titulo: 'Clean Code', autor: 'Robert C. Martin', precio: 35.00, categoria: 'Tecnología', descripcion: 'El estándar de la industria para escribir código legible, mantenible y profesional.', rating: 4.6, colorFondo: '#10b981', destacado: false },
  { id: '22', slug: 'jojos-bizarre-adventure', titulo: "JoJo's Bizarre Adventure", autor: 'Hirohiko Araki', precio: 12.99, categoria: 'Manga', descripcion: 'La saga generacional más extravagante del manga. Cada arco sigue a un nuevo JoJo con poderes llamados Stands.', rating: 4.9, colorFondo: '#db2777', destacado: true },
]

export function getTodos() {
  return libros
}

export function getDestacados() {
  return libros.filter((l) => l.destacado)
}

export function getPorSlug(slug) {
  return libros.find((l) => l.slug === slug) ?? null
}

export function buscar(query) {
  const q = query.toLowerCase()
  return libros.filter(
    (l) =>
      l.titulo.toLowerCase().includes(q) ||
      l.autor.toLowerCase().includes(q) ||
      l.categoria.toLowerCase().includes(q)
  )
}

export function agregarLibro(libro) {
  libros.push(libro)
}

// Este archivo contiene el array de libros en memoria y las funciones para consultarlos:
// getTodos, getDestacados, getPorSlug, buscar y agregarLibro.
