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
//   repoUrl       URL completa del repositorio.
//   featured      true en UN solo proyecto: el destacado.
//   hasCaseStudy  Se queda en false hasta que exista la página (fase 7).

export const projectTypes = {
  produccion: { label: "en producción", status: "En producción" },
  personal: { label: "personal", status: "Proyecto personal" },
  curso: { label: "curso", status: "Proyecto de curso" },
};

// DATOS DE EJEMPLO: los corchetes marcan lo que falta reemplazar.
export const projects = [
  {
    slug: "proyecto-produccion",
    name: "[Proyecto en producción]",
    type: "produccion",
    status: "En producción, lo uso a diario",
    summary: "[Una línea: qué resuelve]",
    description:
      "[Qué problema resuelve, para quién y qué decisión técnica tomaste. Dos o tres líneas.]",
    stack: ["Django", "DRF", "React", "PostgreSQL", "Docker"],
    image: null,
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/Ricardoge25",
    featured: true,
    hasCaseStudy: false,
  },
  {
    slug: "proyecto-2",
    name: "[Proyecto 2]",
    type: "personal",
    summary: "[Una línea: qué resuelve]",
    description:
      "[Qué problema resuelve, para quién y qué decisión técnica tomaste. Dos o tres líneas.]",
    stack: ["Django", "DRF", "PostgreSQL"],
    image: null,
    demoUrl: null,
    repoUrl: "https://github.com/Ricardoge25",
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "proyecto-3",
    name: "[Proyecto 3]",
    type: "personal",
    summary: "[Una línea: qué resuelve]",
    description:
      "[Qué problema resuelve, para quién y qué decisión técnica tomaste. Dos o tres líneas.]",
    stack: ["React", "Tailwind CSS"],
    image: null,
    demoUrl: null,
    repoUrl: "https://github.com/Ricardoge25",
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "proyecto-4",
    name: "[Proyecto 4]",
    type: "curso",
    summary: "[Una línea: qué resuelve]",
    description:
      "[Qué problema resuelve, para quién y qué decisión técnica tomaste. Dos o tres líneas.]",
    stack: ["Node.js", "Express"],
    image: null,
    demoUrl: null,
    repoUrl: "https://github.com/Ricardoge25",
    featured: false,
    hasCaseStudy: false,
  },
];
