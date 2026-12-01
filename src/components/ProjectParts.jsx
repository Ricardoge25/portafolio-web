// Piezas que comparten el panel de detalle (escritorio) y las filas
// expandibles (móvil y tablet).

const BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-small";

// Enlace externo: abre otra pestaña y lo avisa a los lectores de pantalla
function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}

export function StackChips({ stack }) {
  return (
    <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-line-strong px-3 py-1 font-mono text-meta text-content-soft"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

// "Ver demo" solo existe si el proyecto tiene demo
export function ProjectActions({ project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.demoUrl && (
        <ExternalLink
          href={project.demoUrl}
          className={`${BUTTON} bg-linear-to-r from-gradient-start to-gradient-end font-semibold text-on-gradient`}
        >
          Ver demo
        </ExternalLink>
      )}
      <ExternalLink
        href={project.repoUrl}
        className={`${BUTTON} border border-line-strong text-content transition-colors duration-150 ease-out hover:bg-raised`}
      >
        Ver código
      </ExternalLink>
    </div>
  );
}
