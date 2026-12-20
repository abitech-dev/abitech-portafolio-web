const es = {
  sitio: {
    saltar: "Saltar al contenido",
    navegacion: "Secciones",
    blog: "Blog",
    otraPestana: "abre en otra pestaña",
    menu: "Menú",
    cerrar: "Cerrar",
    perfiles: "Perfiles y correo",
    correo: "Correo",
    fotoDe: (nombre: string) => `Foto de ${nombre}`,
    temaOscuro: "Tema oscuro",
    pais: "Perú",
    idioma: "Idioma",
    nombresDeIdioma: { es: "Español", en: "English" },
    locale: "es_PE",
  },
  pie: {
    llamado: "¿Tienes una idea o un proyecto?",
    detalle: "Escríbeme y conversemos.",
    escribir: "Escribir correo",
    marca: "ABItech Perú.",
    actualizado: "Actualizado en",
    codigo: "Este sitio en GitHub",
  },
  secciones: {
    inicio: "Inicio",
    proyectos: "Proyectos",
    escritos: "Blog",
    cv: "CV",
    codigoAbierto: "Código abierto",
    aprende: "Aprende",
    sobreMi: "Sobre mí",
    buscar: "Buscar",
    contacto: "Contacto",
  },
  fechas: { locale: "es-PE", desde: "desde", hasta: "a" },
  cv: {
    descargar: "Descargar CV en PDF",
    otraVersion: "English version",
    titulo: "Currículum",
    descripcion: (nombre: string) =>
      `Experiencia, formación, certificaciones y habilidades de ${nombre}.`,
    experiencia: "Experiencia",
    formacion: "Formación",
    certificaciones: "Certificaciones",
    verificar: "Verificar",
    habilidades: "Habilidades",
    niveles: { 3: "Avanzado", 2: "Intermedio", 1: "Básico" },
    idiomas: "Idiomas",
  },
  inicio: {
    saludo: "Hola, soy",
    descripcion:
      "Desarrollador full stack en Perú. Hice integraciones bancarias para Interbank y Scotiabank, y trabajo con Laravel, Vue, .NET y AWS.",
    mision:
      "Construyo software que la gente usa todos los días, desde Huánuco para el mundo.",
    misionResaltada: "todos los días",
    intro:
      "Soy desarrollador full stack. Fundé ABItech Perú y escribo para enseñar tecnología en español.",
    trabajoCon: "Trabajo con",
    cifras: {
      anios: "años de experiencia",
      usuarios: "usuarios en Tu Coach",
      proyectos: "proyectos",
    },
    verProyectos: "Ver proyectos",
    conoceme: "Conóceme",
    recorrido: "Mi recorrido",
    hitos: [
      {
        anio: "2023",
        texto:
          "Hice mis prácticas en IT Corp y construí un sistema de horas para unos 50 consultores SAP.",
      },
      {
        anio: "2023",
        texto:
          "Desarrollé Tu Coach UDH, una plataforma de cursos con más de {usuarios} usuarios.",
        ruta: "/proyectos/tu-coach",
        enlace: "Ver el proyecto",
      },
      {
        anio: "2024",
        texto:
          "Dirigí el Laboratorio de Transformación Digital de la Universidad de Huánuco.",
      },
      {
        anio: "2025",
        texto:
          "Desarrollé unos 10 servicios de integración para el sistema de tarjetas de Interbank.",
      },
      {
        anio: "2025",
        texto: "Fundé ABItech Perú y cofundé Arsy Innova.",
      },
      {
        anio: "Hoy",
        texto:
          "Soy desarrollador full stack en Tecnovo y escribo un libro para aprender Docker.",
        ruta: "/aprende",
        enlace: "Ver el libro",
      },
    ],
    frentes: "Lo que hago",
    construyo: {
      titulo: "Construyo",
      texto:
        "Sistemas web, integraciones bancarias y plataformas de cursos en producción.",
      enlace: (n: number) => `${n} proyectos`,
    },
    enseno: {
      titulo: "Enseño",
      texto: "Escribo en español para que aprender tecnología cueste menos.",
      enlace: () => "Ver libros",
    },
    comparto: {
      titulo: "Comparto",
      texto:
        "Paquetes de código abierto para Laravel, Django y JavaScript, listos para usar.",
      enlace: (n: number) => `${n} paquetes`,
    },
    destacados: "Proyectos destacados",
    verTodos: "Ver todos los proyectos",
  },
  proyectos: {
    descripcion: (nombre: string) =>
      `Proyectos de ${nombre}, entre plataformas de cursos, integraciones bancarias y sistemas de salud.`,
    intro:
      "Lo que construí en empresas y por mi cuenta. Los de clientes privados van sin su nombre.",
    filtrar: "Filtrar por tecnología",
    todos: "Todos",
    unidad: "proyectos",
    tipo: "Proyecto",
    tecnologias: "Tecnologías",
    verEnLinea: "Ver en línea",
    verCaso: "Ver el caso",
    volver: "Todos los proyectos",
    reto: "El reto",
    resultados: "Resultados",
    enElBlog: "Lo conté en el blog",
    portadaDe: (nombre: string) => `Portada de ${nombre}`,
  },
  buscador: {
    descripcion: (nombre: string) =>
      `Busca en los artículos, notas, proyectos y libros de ${nombre}.`,
    intro: "Artículos, notas, proyectos, libros y paquetes de código abierto.",
    isla: {
      etiqueta: "Buscar en el sitio",
      marcador: "Escribe una tecnología, un proyecto o un tema",
      sinResultados: "No encontré nada para «{termino}»",
      ayudaSinResultados:
        "Revisa cómo lo escribiste o prueba con uno de estos temas.",
      unResultado: "1 resultado",
      variosResultados: "{n} resultados",
      sinIndice: "El buscador no está disponible en este momento.",
      limpiar: "Borrar la búsqueda",
      temasFrecuentes: "Temas frecuentes",
    },
  },
  codigoAbierto: {
    descripcion: (nombre: string) =>
      `Paquetes de código abierto de ${nombre} para Laravel, Django y JavaScript, listos para usar en tus proyectos.`,
    intro: "Paquetes que saqué de mis proyectos para que otros los usen.",
    verEnGithub: "Ver en GitHub",
    verEn: "Ver en",
    integra: "Integra",
    instalacion: "Instalación",
    copiar: "Copiar el comando",
    copiado: "Comando copiado",
    volver: "Todo el código abierto",
    tipo: "Paquete",
  },
  aprende: {
    descripcion: (nombre: string) =>
      `Libros de ${nombre} para aprender tecnología en español, empezando por Docker.`,
    intro:
      "Libros y cursos para aprender una tecnología de principio a fin, en español.",
    tipos: { libro: "Libro", curso: "Curso" },
    verTemario: (n: number) => `Ver los ${n} volúmenes`,
    volumenes: "Volúmenes",
    volumen: (n: number) => `Volumen ${n}`,
    recursos: "Recursos",
    volver: "Volver a Aprende",
    portadaDe: (titulo: string) => `Portada de ${titulo}`,
  },
  sobreMi: {
    descripcion: (nombre: string) =>
      `Quién es ${nombre}, desarrollador full stack de Huánuco, Perú.`,
    vivo: (ciudad: string) => `Vivo en ${ciudad}, Perú, y trabajo en remoto.`,
    verCv: "Ver mi CV",
    altInterbank:
      "Abimael de pie frente a un muro verde con una pantalla que dice «Más de 2 millones de usuarios», en Interbank",
    pieInterbank: "En Interbank, donde desarrollé flujos de integración.",
    formacion: "Formación",
    altSustentacion:
      "Abimael con terno sostiene el acta de sustentación de su tesis, junto a las banderas del Perú, de la Universidad de Huánuco y de Huánuco",
    pieSustentacion: "El día de la sustentación de mi tesis.",
    tipoTitulo: "Título",
    tipoMaestria: "Maestría",
    estudios: (universidad: string, maestria: string, escuela: string) =>
      `Me titulé como ingeniero de sistemas e informática en la ${universidad}, con una tesis que evaluó Tu Coach UDH con 60 tesistas. También egresé de la ${maestria} de la ${escuela}.`,
    escribo: "Lo que escribo",
  },
  compartir: {
    pregunta: "¿Te pareció interesante?",
    invitacion: "Compártelo con alguien a quien le pueda servir.",
    titulo: "Compartir en redes",
    en: "Compartir en",
    copiar: "Copiar enlace",
    copiado: "Enlace copiado",
  },
  escritos: {
    descripcion: (nombre: string) =>
      `Artículos y notas de ${nombre} sobre desarrollo web, nube y lo que aprende en el camino.`,
    intro: "Decisiones, errores y soluciones de lo que construyo.",
    vacio: "Pronto publicaré la primera entrada.",
    articulo: "Artículo",
    nota: "Nota",
    minutos: (n: number) => `${n} min de lectura`,
    volver: "Volver al blog",
    delProyecto: "Del proyecto",
    etiquetas: "Etiquetas",
    sobre: (etiqueta: string) => `Publicaciones sobre ${etiqueta}`,
    suscribirse: "Suscribirse por RSS",
  },
  contacto: {
    descripcion: (nombre: string) =>
      `Cómo contactar a ${nombre} por correo, LinkedIn o GitHub.`,
    intro:
      "Escríbeme por proyectos, colaboraciones o para conversar sobre tecnología.",
  },
};

export type Textos = typeof es;

const en: Textos = {
  sitio: {
    saltar: "Skip to content",
    navegacion: "Sections",
    blog: "Blog",
    otraPestana: "opens in a new tab",
    menu: "Menu",
    cerrar: "Close",
    perfiles: "Profiles and email",
    correo: "Email",
    fotoDe: (nombre) => `Photo of ${nombre}`,
    temaOscuro: "Dark theme",
    pais: "Peru",
    idioma: "Language",
    nombresDeIdioma: { es: "Español", en: "English" },
    locale: "en_US",
  },
  pie: {
    llamado: "Have an idea or a project?",
    detalle: "Write to me and let's talk.",
    escribir: "Send an email",
    marca: "ABItech Perú.",
    actualizado: "Updated",
    codigo: "This site on GitHub",
  },
  secciones: {
    inicio: "Home",
    proyectos: "Projects",
    escritos: "Blog",
    cv: "Resume",
    codigoAbierto: "Open source",
    aprende: "Learn",
    sobreMi: "About",
    buscar: "Search",
    contacto: "Contact",
  },
  fechas: { locale: "en-US", desde: "since", hasta: "to" },
  cv: {
    descargar: "Download resume (PDF)",
    otraVersion: "Versión en español",
    titulo: "Resume",
    descripcion: (nombre) =>
      `Experience, education, certifications and skills of ${nombre}.`,
    experiencia: "Experience",
    formacion: "Education",
    certificaciones: "Certifications",
    verificar: "Verify",
    habilidades: "Skills",
    niveles: { 3: "Advanced", 2: "Intermediate", 1: "Basic" },
    idiomas: "Languages",
  },
  inicio: {
    saludo: "Hi, I'm",
    descripcion:
      "Full stack developer in Peru. I built banking integrations for Interbank and Scotiabank, and I work with Laravel, Vue, .NET and AWS.",
    mision: "I build software people use every day, from Huánuco to the world.",
    misionResaltada: "every day",
    intro:
      "I am a full stack developer. I founded ABItech Perú and I write to teach technology in Spanish.",
    trabajoCon: "I work with",
    cifras: {
      anios: "years of experience",
      usuarios: "users on Tu Coach",
      proyectos: "projects",
    },
    verProyectos: "See projects",
    conoceme: "About me",
    recorrido: "My journey",
    hitos: [
      {
        anio: "2023",
        texto:
          "Interned at IT Corp and built a timesheet system for about 50 SAP consultants.",
      },
      {
        anio: "2023",
        texto:
          "Built Tu Coach UDH, a course platform with more than {usuarios} users.",
        ruta: "/proyectos/tu-coach",
        enlace: "See the project",
      },
      {
        anio: "2024",
        texto:
          "Led the Digital Transformation Lab at the University of Huánuco.",
      },
      {
        anio: "2025",
        texto:
          "Built about 10 integration services for Interbank's card system.",
      },
      {
        anio: "2025",
        texto: "Founded ABItech Perú and co-founded Arsy Innova.",
      },
      {
        anio: "Today",
        texto:
          "Full stack developer at Tecnovo, writing a book to learn Docker.",
        ruta: "/aprende",
        enlace: "See the book",
      },
    ],
    frentes: "What I do",
    construyo: {
      titulo: "I build",
      texto:
        "Web systems, banking integrations and course platforms in production.",
      enlace: (n) => `${n} projects`,
    },
    enseno: {
      titulo: "I teach",
      texto: "I write in Spanish so learning technology is easier.",
      enlace: () => "See books",
    },
    comparto: {
      titulo: "I share",
      texto:
        "Open source packages for Laravel, Django and JavaScript, ready to use.",
      enlace: (n) => `${n} packages`,
    },
    destacados: "Featured projects",
    verTodos: "See all projects",
  },
  proyectos: {
    descripcion: (nombre) =>
      `Projects by ${nombre}, including course platforms, banking integrations and health systems.`,
    intro:
      "What I built at companies and on my own. Projects for private clients are shown without their name.",
    filtrar: "Filter by technology",
    todos: "All",
    unidad: "projects",
    tipo: "Project",
    tecnologias: "Technologies",
    verEnLinea: "Visit site",
    verCaso: "Read the case",
    volver: "All projects",
    reto: "The challenge",
    resultados: "Results",
    enElBlog: "On the blog",
    portadaDe: (nombre) => `Home page of ${nombre}`,
  },
  buscador: {
    descripcion: (nombre) =>
      `Search the articles, notes, projects and books of ${nombre}.`,
    intro: "Articles, notes, projects, books and open source packages.",
    isla: {
      etiqueta: "Search the site",
      marcador: "Type a technology, a project or a topic",
      sinResultados: "Nothing found for “{termino}”",
      ayudaSinResultados: "Check the spelling or try one of these topics.",
      unResultado: "1 result",
      variosResultados: "{n} results",
      sinIndice: "Search is not available right now.",
      limpiar: "Clear search",
      temasFrecuentes: "Popular topics",
    },
  },
  codigoAbierto: {
    descripcion: (nombre) =>
      `Open source packages by ${nombre} for Laravel, Django and JavaScript, ready to use in your projects.`,
    intro: "Packages I extracted from my projects so others can use them.",
    verEnGithub: "View on GitHub",
    verEn: "View on",
    integra: "Integrates",
    instalacion: "Installation",
    copiar: "Copy the command",
    copiado: "Command copied",
    volver: "All open source",
    tipo: "Package",
  },
  aprende: {
    descripcion: (nombre) =>
      `Books by ${nombre} to learn technology in Spanish, starting with Docker.`,
    intro:
      "Books and courses to learn a technology from start to finish, in Spanish.",
    tipos: { libro: "Book", curso: "Course" },
    verTemario: (n) => `See all ${n} volumes`,
    volumenes: "Volumes",
    volumen: (n) => `Volume ${n}`,
    recursos: "Resources",
    volver: "Back to Learn",
    portadaDe: (titulo) => `Cover of ${titulo}`,
  },
  sobreMi: {
    descripcion: (nombre) =>
      `Who ${nombre} is, a full stack developer from Huánuco, Peru.`,
    vivo: (ciudad) => `I live in ${ciudad}, Peru, and work remotely.`,
    verCv: "View my resume",
    altInterbank:
      "Abimael standing in front of a green wall with a screen that reads «More than 2 million users», at Interbank",
    pieInterbank: "At Interbank, where I built integration flows.",
    formacion: "Education",
    altSustentacion:
      "Abimael in a suit holding his thesis defense record, next to the flags of Peru, the University of Huánuco and Huánuco",
    pieSustentacion: "The day I defended my thesis.",
    tipoTitulo: "Professional degree",
    tipoMaestria: "Master's",
    estudios: (universidad, maestria, escuela) =>
      `I earned my professional degree in Systems and Computer Engineering at the ${universidad}, with a thesis that evaluated Tu Coach UDH with 60 thesis students. I also completed the coursework of the ${maestria} at ${escuela}.`,
    escribo: "What I write",
  },
  compartir: {
    pregunta: "Found this interesting?",
    invitacion: "Share it with someone it could help.",
    titulo: "Share on social media",
    en: "Share on",
    copiar: "Copy link",
    copiado: "Link copied",
  },
  escritos: {
    descripcion: (nombre) =>
      `Articles and notes by ${nombre} about web development, the cloud and what he learns along the way.`,
    intro: "Decisions, mistakes and fixes from what I build.",
    vacio: "The first post is coming soon.",
    articulo: "Article",
    nota: "Note",
    minutos: (n) => `${n} min read`,
    volver: "Back to the blog",
    delProyecto: "From the project",
    etiquetas: "Tags",
    sobre: (etiqueta) => `Posts about ${etiqueta}`,
    suscribirse: "Subscribe via RSS",
  },
  contacto: {
    descripcion: (nombre) =>
      `How to contact ${nombre} by email, LinkedIn or GitHub.`,
    intro:
      "Write to me about projects, collaborations or just to talk about technology.",
  },
};

export const TEXTOS = { es, en } as const;
