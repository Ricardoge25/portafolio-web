import { Link } from "react-router";
import { getDisplayUrl, getOutputLabel } from "../utils/projects";
import { getProgressBar } from "../utils/caseStudy";
import CaseArchitecture from "./CaseArchitecture";
import { useTranslation } from "react-i18next";

// Secciones de la página de caso de estudio.

const DOTS =
  "bg-[radial-gradient(var(--theme-line)_1px,transparent_1px)] bg-size-[14px_14px]";

const TITLE = "font-mono text-feature font-extrabold tracking-tighter";

// Sección con el título a la izquierda (escritorio) y el contenido a la derecha.
// `stacked`: el título y su introducción van arriba y el contenido ocupa todo el ancho.
function CaseSection({ id, title, intro, stacked = false, children }) {
  const headingId = `caso-${id}`;
  return (
    <section
      aria-labelledby={headingId}
      className={
        stacked
          ? "flex flex-col gap-8"
          : "grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16"
      }
    >
      {stacked ? (
        <div className="grid gap-3 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id={headingId} className={TITLE}>
            {title}
          </h2>
          {intro && <p className="max-w-2xl text-body text-content-soft">{intro}</p>}
        </div>
      ) : (
        <h2 id={headingId} className={TITLE}>
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

// Marco de navegador con la captura principal (2400 × 1500)
export function CaseHeroFrame({ project, image }) {
  const { t } = useTranslation();

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full bg-line-strong"
          />
        ))}
        <span className="ml-3 truncate font-mono text-meta text-content-muted">
          {getDisplayUrl(project) || project.name}
        </span>
      </div>
      {image ? (
        <img
          src={image}
          alt={t("caseStudy.heroAlt", { name: project.name })}
          width="2400"
          height="1500"
          className="aspect-16/10 h-auto w-full object-cover"
        />
      ) : (
        <div
          className={`flex aspect-16/10 flex-col items-center justify-center gap-2 p-4 text-center font-mono text-meta text-content-muted ${DOTS}`}
        >
          <span className="text-content-soft">{t("caseStudy.heroPlaceholder")}</span>
          <span>2400 × 1500, .webp</span>
        </div>
      )}
    </div>
  );
}

export function CaseProblem({ problem }) {
  const { t } = useTranslation();

  return (
    <CaseSection id="problema" title={t("caseStudy.problem")}>
      <div className="flex max-w-170 flex-col gap-5">
        <p className="text-lead">{problem.text}</p>
        <p className="text-body text-content-soft">{problem.constraints}</p>
      </div>
    </CaseSection>
  );
}

export function CaseArchitectureSection({ architecture }) {
  const { t } = useTranslation();

  return (
    <CaseSection
      id="arquitectura"
      title={t("caseStudy.architecture")}
      intro={t("caseStudy.architectureIntro")}
      stacked
    >
      <CaseArchitecture architecture={architecture} />
    </CaseSection>
  );
}

export function CaseDecisions({ decisions }) {
  const { t } = useTranslation();

  return (
    <CaseSection id="decisiones" title={t("caseStudy.decisions")}>
      <ol className="flex flex-col">
        {decisions.map((decision, index) => (
          <li
            key={decision.title}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-line py-6"
          >
            {/* Las decisiones sí son una secuencia: van numeradas */}
            <span aria-hidden="true" className="font-mono text-small text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-block font-semibold">{decision.title}</h3>
              <p className="text-body text-content-soft">{decision.why}</p>
              <p className="font-mono text-meta text-content-muted">
                {t("caseStudy.cost")}: <span className="text-content-soft">{decision.cost}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </CaseSection>
  );
}

// Una captura secundaria dentro de un panel
function Shot({ shot }) {
  return (
    <figure className="flex flex-col gap-2">
      {shot.src ? (
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          className="aspect-16/10 w-full rounded-panel border border-line object-cover"
        />
      ) : (
        <div
          className={`flex aspect-16/10 items-center justify-center rounded-panel border border-line bg-surface p-4 text-center font-mono text-meta text-content-muted ${DOTS}`}
        >
          {shot.caption}
        </div>
      )}
      {shot.src && (
        <figcaption className="font-mono text-meta text-content-muted">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function CaseResults({ results, shots }) {
  const { t } = useTranslation();

  return (
    <CaseSection
      id="resultado"
      title={t("caseStudy.results")}
      intro={t("caseStudy.resultsIntro")}
      stacked
    >
      <ul className="grid gap-6 md:grid-cols-3">
        {results.map((result) => (
          <li
            key={result.label}
            className="flex flex-col gap-2 rounded-panel border border-line bg-surface p-6"
          >
            {/* text-accent y no el gradiente: el degradado sobre fondo claro
                no llega a contraste AA */}
            <span className="font-mono text-feature font-extrabold text-accent">
              {result.value}
            </span>
            <span className="text-body text-content-soft">{result.label}</span>
          </li>
        ))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2">
        {shots.map((shot) => (
          <Shot key={shot.caption} shot={shot} />
        ))}
      </div>
    </CaseSection>
  );
}

export function CaseLearned({ learned }) {
  const { t } = useTranslation();
    const total = 12;

  return (
    <CaseSection id="aprendi" title={t("caseStudy.learned")}>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h3 className="text-block font-semibold">{t("caseStudy.different")}</h3>
          <p className="text-body text-content-soft">{learned.different}</p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-block font-semibold">{t("caseStudy.next")}</h3>
          <p className="text-body text-content-soft">{learned.next}</p>
          <p className="font-mono text-meta text-accent">
            <span aria-hidden="true">
              {t("caseStudy.training")} {getProgressBar(learned.progress, total)}
            </span>
            <span className="sr-only">
              {t("caseStudy.progress", { done: learned.progress, total })}
            </span>
          </p>
        </div>
      </div>
    </CaseSection>
  );
}

// Cierre: volver y "siguiente salida". Si el siguiente proyecto no tiene
// caso de estudio, el enlace lleva a la lista de proyectos.
export function CaseFooterNav({ next, nextIndex }) {
  const { t } = useTranslation();
  const to = next.hasCaseStudy
    ? `/proyectos/${next.slug}`
    : { pathname: "/", hash: "#Proyectos" };

  return (
    <nav
      aria-label={t("caseStudy.moreProjects")}
      // Dos columnas siempre: un nombre largo hace varias líneas dentro de la
      // suya en vez de caer debajo de "Volver a proyectos"
      className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-t border-line pt-8 sm:gap-6"
    >
      <Link
        to={{ pathname: "/", hash: "#Proyectos" }}
        className="inline-flex min-h-11 items-center text-small text-content-soft hover:text-accent sm:text-body"
      >
        {t("caseStudy.back")}
      </Link>
      <Link to={to} className="group flex min-w-0 flex-col items-end gap-0.5 text-right">
        <span className="font-mono text-meta text-content-muted">
          {t("caseStudy.nextOutput")} {getOutputLabel(nextIndex, t("projects.output"))}
        </span>
        <span className="text-block font-semibold group-hover:text-accent">
          {next.name}
        </span>
      </Link>
    </nav>
  );
}
