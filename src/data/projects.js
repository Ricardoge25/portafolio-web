// Proyectos del portafolio.
//
// CÓMO ACTUALIZAR (no hace falta tocar ningún componente):
// 1. Copia un objeto de `projects` y cambia sus datos.
// 2. El ORDEN del arreglo es el orden por impacto: el primero es el de mayor impacto.
// 3. Captura: guárdala en public/projects/<slug>.webp (1600×1000)
//    y escribe image: "/projects/<slug>.webp". Sin captura todavía: image: null.
//
// Campos:
//   slug          Identificador único en minúsculas y con guiones. No lo cambies
//                 después de publicarlo: será la URL del caso de estudio.
//   name          Nombre del proyecto.
//   type          Una clave de `projectTypes`: "produccion" | "personal" | "curso".
//   status        Opcional. Reemplaza el texto de estado que da el tipo.
//   summary       Una línea: qué resuelve (se ve en la lista).
//   description   2 o 3 líneas: qué problema, para quién y qué decisión técnica.
//   stack         Lista de tecnologías.
//   image         Ruta de la captura o null.
//   demoUrl       URL completa (https://...) o null. Con null no hay "Ver demo".
//   repoUrl       URL completa del repositorio o null. Con null no hay "Ver código"
//                 (repositorio privado). Un proyecto puede no tener demo ni
//                 repositorio: se muestra igual, solo con su captura y su texto.
//   featured      true en UN solo proyecto: el destacado.
//   hasCaseStudy  true si existe su caso en src/data/caseStudies.js.

export const projectTypes = {
  produccion: { label: "en producción", status: "En producción" },
  personal: { label: "personal", status: "Proyecto personal" },
  curso: { label: "curso", status: "Proyecto de curso" },
};

// DATOS DE EJEMPLO: los corchetes marcan lo que falta reemplazar.
export const projects = [
  {
    slug: "habit-tracker",
    name: "Habit Tracker",
    type: "produccion",
    status: "En producción, lo uso a diario",
    summary: "Seguimiento de hábitos con rachas, XP y niveles.",
    description:
      "Aplicación para registrar hábitos diarios, semanales y mensuales, con rachas, XP y niveles que premian la constancia; la uso todos los días. Separé la API (Django REST Framework con autenticación JWT) del frontend en React para desplegarlos por separado en Render y Netlify, con PostgreSQL en Supabase y pruebas automatizadas en GitHub Actions.",
    stack: ["Django", "DRF", "React", "Tailwind CSS", "PostgreSQL", "Docker", "GitHub Actions"],
    image: "/projects/habit-tracker.webp",
    demoUrl: "https://my-habitflow-app.netlify.app",
    repoUrl: "https://github.com/Ricardoge25/Habit-Tracker",
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "eliza-producciones",
    name: "Eliza Producciones Portafolio",
    type: "produccion",
    status: "Publicado para una clienta",
    summary: "Portafolio web para una comunicadora audiovisual.",
    description:
      "Sitio para que una comunicadora audiovisual de Medellín presente sus proyectos, servicios y testimonios a posibles clientes. Separé todo el contenido en archivos de datos, así que agregar un proyecto o un servicio no exige tocar los componentes, y cada proyecto se abre en un modal con sus premios y enlaces.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    image: "/projects/eliza-producciones.webp",
    demoUrl: "https://elizaproducciones.netlify.app",
    repoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "intranote",
    name: "IntraNote",
    type: "curso",
    status: "Proyecto de grado para Comware S.A.",
    summary: "Gestión centralizada de incidentes y notas operativas.",
    description:
      "Aplicación web interna, desarrollada como proyecto de grado para Comware S.A., que reúne en una sola plataforma los incidentes de servicio de los clientes (servicio, contacto e IP) y las notas operativas del equipo, con acceso solo para usuarios autenticados. La organicé en apps de Django separadas por dominio, con vistas basadas en clases, y la preparé para producción con Gunicorn y WhiteNoise.",
    stack: ["Django", "PostgreSQL", "Bootstrap", "JavaScript"],
    image: "/projects/intranote.webp",
    demoUrl: null,
    repoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "de-sol-a-luna",
    name: "De Sol a Luna",
    type: "produccion",
    status: "Publicado para un cliente, en producción",
    summary: "Sitio de promoción de un cortometraje en Smartfilms 2025.",
    description:
      "Sitio web para un cliente que quería promocionar su cortometraje durante su participación en el festival Smartfilms 2025: reúne la información de la obra, su equipo y el proceso de producción. Lo construí y desplegué en menos de una semana, y sigue en línea con muy pocos cambios pedidos por el cliente. El plazo me enseñó a recoger feedback de inmediato y a corregir errores bajo presión.",
    stack: ["React", "Tailwind CSS", "Netlify"],
    image: "/projects/de-sol-a-luna-web.webp",
    demoUrl: "https://desolalunaweb.netlify.app/",
    repoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "finance-tracker",
    name: "Finance Tracker",
    type: "personal",
    status: "Proyecto personal, en desarrollo",
    summary: "Cuentas, gastos y transferencias con trazabilidad completa.",
    description:
      "Aplicación para llevar cuentas, ingresos, gastos y transferencias, con un dashboard de gráficas. En la API, cada movimiento actualiza el saldo dentro de una transacción con bloqueo de fila, y los montos no se editan: se corrigen con una reversión que conserva el historial, como en un libro contable.",
    stack: ["Next.js", "Node.js", "Express", "PostgreSQL", "shadcn/ui", "Recharts"],
    image: "/projects/finance-tracker.webp",
    demoUrl: null,
    repoUrl: "https://github.com/Ricardoge25/Finance-Tracker",
    featured: false,
    hasCaseStudy: false,
  },
];
