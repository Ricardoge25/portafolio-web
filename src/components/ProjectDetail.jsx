import { getDisplayUrl, getProjectStatus } from "../utils/projects";

// Fondo de puntos para el marco cuando todavía no hay captura
const DOTS =
  "bg-[radial-gradient(var(--theme-line)_1px,transparent_1px)] bg-size-[14px_14px]";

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

// Marco de navegador con la captura del proyecto
function BrowserFrame({ project }) {
  return (
    <div className="overflow-hidden rounded-field border border-line bg-page">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-line-strong"
          />
        ))}
        <span className="ml-2 truncate font-mono text-meta text-content-muted">
          {getDisplayUrl(project)}
        </span>
      </div>

      {project.image ? (
        <img
          src={project.image}
          alt={`Captura de ${project.name}`}
          width="1600"
          height="1000"
          loading="lazy"
          className="aspect-16/10 h-auto w-full object-cover"
        />
      ) : (
        <div
          className={`flex aspect-16/10 flex-col items-center justify-center gap-2 p-4 text-center font-mono text-meta text-content-muted ${DOTS}`}
        >
          <span className="text-content-soft">[Captura de {project.name}]</span>
          <span>1600 × 1000, .webp</span>
        </div>
      )}
    </div>
  );
}

export default function ProjectDetail({ id, project, types }) {
  return (
    // De 1280 px en adelante, captura y texto van lado a lado
    <article
      id={id}
      className="grid content-center items-center gap-6 rounded-panel border border-line bg-surface p-4 sm:p-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
      <BrowserFrame project={project} />

      <div className="flex flex-col gap-4">
        {/* El punto con gradiente marca que hay una demo para probar */}
        <p className="flex items-center gap-2 text-small text-content-soft">
          <span
            aria-hidden="true"
            className={`size-2 shrink-0 rounded-full ${
              project.demoUrl
                ? "bg-linear-to-br from-gradient-start to-gradient-end"
                : "bg-line-strong"
            }`}
          />
          {getProjectStatus(project, types)}
        </p>

        <h3 className="text-feature font-semibold">{project.name}</h3>
        <p className="text-body text-content-soft">{project.description}</p>

        <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line-strong px-3 py-1 font-mono text-meta text-content-soft"
            >
              {tech}
            </li>
          ))}
        </ul>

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
      </div>
    </article>
  );
}
