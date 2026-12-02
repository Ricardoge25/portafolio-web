// Reglas de la página de caso de estudio. Funciones puras: sin React.

// El caso de un proyecto, o null si no existe (ruta inventada o sin caso).
export function getCaseStudy(caseStudies, slug) {
  return Object.hasOwn(caseStudies, slug) ? caseStudies[slug] : null;
}

// "Siguiente salida": el proyecto que sigue en el orden por impacto.
// Después del último vuelve al primero.
export function getNextProject(projects, slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

// Texto del indicador "entrenando ▓▓▓░░░": `progress` de 0 a `total` bloques.
export function getProgressBar(progress, total = 12) {
  const filled = Math.min(Math.max(Math.round(progress), 0), total);
  return "▓".repeat(filled) + "░".repeat(total - filled);
}

// Todos los componentes de la arquitectura, en el orden en que viaja una petición.
export function getArchitectureNodes(architecture) {
  return [architecture.client, architecture.api, ...architecture.services];
}

// Revisa errores de captura. Devuelve una lista de mensajes (vacía = todo bien).
export function findCaseStudyErrors(projects, caseStudies) {
  const errors = [];
  const slugs = new Set(projects.map((project) => project.slug));

  projects.forEach((project) => {
    const hasData = Object.hasOwn(caseStudies, project.slug);
    if (project.hasCaseStudy && !hasData) {
      errors.push(`${project.slug}: hasCaseStudy es true pero no hay caso en caseStudies.js`);
    }
    if (!project.hasCaseStudy && hasData) {
      errors.push(`${project.slug}: hay caso en caseStudies.js pero hasCaseStudy es false`);
    }
  });

  Object.entries(caseStudies).forEach(([slug, study]) => {
    if (!slugs.has(slug)) errors.push(`${slug}: no existe un proyecto con ese slug`);
    const ids = getArchitectureNodes(study.architecture).map((node) => node.id);
    if (new Set(ids).size !== ids.length) {
      errors.push(`${slug}: hay ids repetidos en la arquitectura`);
    }
  });

  return errors;
}
