// Reglas de la sección Proyectos. Son funciones puras: reciben datos y
// devuelven un resultado, sin React y sin modificar lo que reciben.

// Regla de cantidad del diseño: hasta 6 en la lista.
// Si hay más, se muestran los 5 de mayor impacto.
const MAX_LISTED = 6;
const LISTED_ON_OVERFLOW = 5;

export function getListedProjects(projects) {
  return projects.length > MAX_LISTED
    ? projects.slice(0, LISTED_ON_OVERFLOW)
    : projects;
}

// El proyecto destacado; si ninguno está marcado, el primero (mayor impacto).
export function getFeaturedProject(projects) {
  return projects.find((project) => project.featured) ?? projects[0];
}

// Etiqueta de orden por impacto: posición 0 -> "salida 01".
// `word` es la palabra del idioma activo ("salida", "output").
export function getOutputLabel(index, word = "salida") {
  return `${word} ${String(index + 1).padStart(2, "0")}`;
}

// Texto de estado: el propio del proyecto o, si no tiene, el de su tipo.
export function getProjectStatus(project, types) {
  return project.status ?? types[project.type].status;
}

// Texto para la barra del "navegador": la demo o, si no hay, el repositorio,
// sin "https://" ni "/" final.
export function getDisplayUrl(project) {
  const url = project.demoUrl || project.repoUrl;
  // Un proyecto sin demo ni repositorio no tiene URL que mostrar
  if (!url) return "";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

// Revisa errores de captura. Devuelve una lista de mensajes (vacía = todo bien).
export function findProjectErrors(projects, types) {
  const errors = [];
  const slugs = new Set();
  const required = ["slug", "name", "type", "summary", "description"];

  projects.forEach((project, index) => {
    const id = project.slug || `posición ${index + 1}`;

    if (!project.demoUrl && !project.repoUrl) {
      errors.push(`${id}: necesita "demoUrl" o "repoUrl"`);
    }

    required.forEach((field) => {
      if (!project[field]) errors.push(`${id}: falta "${field}"`);
    });
    if (project.type && !Object.hasOwn(types, project.type)) {
      errors.push(`${id}: el tipo "${project.type}" no existe`);
    }
    if (!Array.isArray(project.stack) || project.stack.length === 0) {
      errors.push(`${id}: "stack" debe ser una lista con elementos`);
    }
    if (slugs.has(project.slug)) errors.push(`${id}: slug repetido`);
    slugs.add(project.slug);
  });

  if (projects.filter((project) => project.featured).length > 1) {
    errors.push("hay más de un proyecto destacado");
  }

  return errors;
}
