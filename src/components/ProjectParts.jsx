import { Link } from "react-router";
import { FiArrowRight } from "react-icons/fi";
import { getDisplayUrl, getProjectStatus } from "../utils/projects";
import { useTranslation } from "react-i18next";

// Piezas que comparten el panel de detalle (escritorio) y las filas
// expandibles (móvil y tablet).

// Fondo de puntos para el marco cuando todavía no hay captura
const DOTS =
  "bg-[radial-gradient(var(--theme-line)_1px,transparent_1px)] bg-size-[14px_14px]";

// Marco de navegador con la captura del proyecto
export function BrowserFrame({ project }) {
  const { t } = useTranslation();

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
          {/* Sin URL (ni demo ni repositorio) la barra muestra el nombre */}
          {getDisplayUrl(project) || project.name}
        </span>
      </div>

      {project.image ? (
        <img
          src={project.image}
          alt={t("projects.screenshotAlt", { name: project.name })}
          width="1600"
          height="1000"
          loading="lazy"
          className="aspect-16/10 h-auto w-full object-cover"
        />
      ) : (
        <div
          className={`flex aspect-16/10 flex-col items-center justify-center gap-2 p-4 text-center font-mono text-meta text-content-muted ${DOTS}`}
        >
          <span className="text-content-soft">
            {t("projects.screenshotPlaceholder", { name: project.name })}
          </span>
          <span>1600 × 1000, .webp</span>
        </div>
      )}
    </div>
  );
}

const BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-small";

// Enlace externo: abre otra pestaña y lo avisa a los lectores de pantalla
function ExternalLink({ href, className, children }) {
  const { t } = useTranslation();

  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> {t("projects.newTab")}</span>
    </a>
  );
}

// El punto con gradiente marca que hay una demo para probar
export function ProjectStatus({ project, types }) {
  return (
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
  );
}

export function StackChips({ stack }) {
  const { t } = useTranslation();

  return (
    <ul aria-label={t("projects.technologies")} className="flex flex-wrap gap-2">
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
// `caseLink={false}` en la propia página del caso: ahí el enlace no tiene sentido
export function ProjectActions({ project, caseLink = true }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-3">
      {project.demoUrl && (
        <ExternalLink
          href={project.demoUrl}
          className={`${BUTTON} bg-linear-to-r from-gradient-start to-gradient-end font-semibold text-on-gradient`}
        >
          {t("projects.viewDemo")}
        </ExternalLink>
      )}
      {/* "Ver código" solo existe si el proyecto tiene repositorio */}
      {project.repoUrl && (
        <ExternalLink
          href={project.repoUrl}
          className={`${BUTTON} border border-line-strong text-content transition-colors duration-150 ease-out hover:bg-raised`}
        >
          {t("projects.viewCode")}
        </ExternalLink>
      )}
      {caseLink && project.hasCaseStudy && (
        <Link
          to={`/proyectos/${project.slug}`}
          className={`${BUTTON} gap-1 font-medium text-accent hover:underline`}
        >
          {t("projects.readCase")}
          <FiArrowRight aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
