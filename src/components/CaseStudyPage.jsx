import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { caseStudies as spanishCaseStudies } from "../data/caseStudies";
import { projects as spanishProjects } from "../data/projects";
import { getListedProjects, getProjectStatus } from "../utils/projects";
import {
  findCaseStudyErrors,
  getCaseStudy,
  getNextProject,
} from "../utils/caseStudy";
import { useContent } from "../i18n/useContent";
import CaseNav from "./CaseNav";
import { ProjectActions } from "./ProjectParts";
import {
  CaseArchitectureSection,
  CaseDecisions,
  CaseFooterNav,
  CaseHeroFrame,
  CaseLearned,
  CaseProblem,
  CaseResults,
} from "./CaseSections";

// Aviso solo en desarrollo: datos del caso mal escritos (se revisa el español,
// que es la fuente).
if (import.meta.env.DEV) {
  const errors = findCaseStudyErrors(spanishProjects, spanishCaseStudies);
  if (errors.length > 0) {
    console.error(`Revisa src/data/caseStudies.js:\n- ${errors.join("\n- ")}`);
  }
}

// Dato de la cabecera: etiqueta mono y valor
function Meta({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-meta text-content-muted">{label}</dt>
      <dd className="mt-1 text-body">{children}</dd>
    </div>
  );
}

function CaseNotFound() {
  const { t } = useTranslation();

  return (
    <>
      <CaseNav projectName={t("caseStudy.notFoundCrumb")} />
      <main className="wrapper flex flex-col items-start gap-4 py-section">
        <h1 className="font-mono text-section font-extrabold tracking-tighter">
          {t("caseStudy.notFoundTitle")}
        </h1>
        <p className="text-body text-content-soft">
          {t("caseStudy.notFoundText")}
        </p>
        <Link
          to={{ pathname: "/", hash: "#Proyectos" }}
          className="inline-flex min-h-11 items-center rounded-full bg-linear-to-r from-gradient-start to-gradient-end px-5 text-small font-semibold text-on-gradient"
        >
          {t("caseStudy.viewProjects")}
        </Link>
      </main>
    </>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { projects, projectTypes, caseStudies } = useContent();
  const project = projects.find((item) => item.slug === slug);
  const study = project ? getCaseStudy(caseStudies, slug) : null;
  const headingRef = useRef(null);

  // Título de la pestaña propio de la página, en el idioma activo. Al salir
  // se devuelve el título general de ese idioma.
  useEffect(() => {
    document.title =
      project && study
        ? t("caseStudy.pageTitle", { name: project.name })
        : t("caseStudy.notFoundTab");
    return () => {
      document.title = i18n.t("meta.title");
    };
  }, [project, study, t, i18n]);

  // Al llegar desde otra ruta, la página empieza arriba del todo (React Router
  // conserva el scroll anterior) y el foco va al título: el lector de pantalla
  // anuncia la página nueva y el teclado empieza ahí
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  if (!project || !study) return <CaseNotFound />;

  const listedProjects = getListedProjects(projects);
  const nextProject = getNextProject(listedProjects, slug);
  const nextIndex = listedProjects.findIndex((item) => item.slug === nextProject.slug);

  return (
    <>
      <CaseNav projectName={project.name} />
      <main className="wrapper flex flex-col gap-16 py-10 lg:gap-24 lg:py-16">
        {/* CABECERA */}
        <div className="flex flex-col gap-10 lg:gap-14">
          {/* items-start: el estado y el título arrancan a la misma altura que
              los metadatos de la derecha */}
          <header className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <p className="flex items-center gap-2 text-small text-content-soft">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${
                    project.demoUrl
                      ? "bg-linear-to-br from-gradient-start to-gradient-end"
                      : "bg-line-strong"
                  }`}
                />
                {getProjectStatus(project, projectTypes)}
              </p>
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-mono text-display font-extrabold tracking-tighter outline-none"
              >
                {project.name}
              </h1>
              <p className="max-w-150 text-lead text-content-soft">{project.summary}</p>
            </div>

            <div className="flex flex-col gap-6">
              <dl className="grid grid-cols-2 gap-x-7 gap-y-5">
                <Meta label={t("caseStudy.role")}>{study.role}</Meta>
                <Meta label={t("caseStudy.duration")}>{study.duration}</Meta>
                <div className="col-span-2">
                  <Meta label={t("caseStudy.stack")}>{project.stack.join(", ")}</Meta>
                </div>
              </dl>
              <ProjectActions project={project} caseLink={false} />
            </div>
          </header>

          {/* Captura propia del caso; si no hay, la del proyecto */}
          <CaseHeroFrame project={project} image={study.image ?? project.image} />
        </div>

        <CaseProblem problem={study.problem} />
        <CaseArchitectureSection architecture={study.architecture} />
        <CaseDecisions decisions={study.decisions} />
        <CaseResults results={study.results} shots={study.shots} />
        <CaseLearned learned={study.learned} />
        <CaseFooterNav next={nextProject} nextIndex={nextIndex} />
      </main>
    </>
  );
}
