import { getDisplayUrl, getProjectStatus } from "../utils/projects";
import { ProjectActions, StackChips } from "./ProjectParts";

// Fondo de puntos para el marco cuando todavía no hay captura
const DOTS =
  "bg-[radial-gradient(var(--theme-line)_1px,transparent_1px)] bg-size-[14px_14px]";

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

// `label` (opcional): la etiqueta "salida NN"; en escritorio ya la da la lista.
// `fade`: aparece con fundido (solo después de que el usuario cambia de proyecto,
// no al cargar la página).
export default function ProjectDetail({ id, project, types, label, fade }) {
  return (
    // De 1280 px en adelante, captura y texto van lado a lado
    <article
      id={id}
      className={`${fade ? "motion-safe:animate-panel-in " : ""}grid content-center items-center gap-6 rounded-panel border border-line bg-surface p-4 sm:p-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]`}
    >
      <BrowserFrame project={project} />

      <div className="flex flex-col gap-4">
        {label && (
          <p className="font-mono text-meta text-content-muted">{label}</p>
        )}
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

        <StackChips stack={project.stack} />
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
