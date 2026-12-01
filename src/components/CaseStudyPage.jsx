import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { caseStudies } from "../data/caseStudies";
import { projects, projectTypes } from "../data/projects";
import { getListedProjects, getProjectStatus } from "../utils/projects";
import {
  findCaseStudyErrors,
  getCaseStudy,
  getNextProject,
} from "../utils/caseStudy";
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

// Aviso solo en desarrollo: datos del caso mal escritos.
if (import.meta.env.DEV) {
  const errors = findCaseStudyErrors(projects, caseStudies);
  if (errors.length > 0) {
    console.error(`Revisa src/data/caseStudies.js:\n- ${errors.join("\n- ")}`);
  }
}

const listedProjects = getListedProjects(projects);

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
  return (
    <>
      <CaseNav projectName="no encontrado" />
      <main className="wrapper flex flex-col items-start gap-4 py-section">
        <h1 className="font-mono text-section font-extrabold tracking-tighter">
          Este caso de estudio no existe
        </h1>
        <p className="text-body text-content-soft">
          La dirección no coincide con ningún proyecto. Vuelve a la lista y elige uno.
        </p>
        <Link
          to={{ pathname: "/", hash: "#Proyectos" }}
          className="inline-flex min-h-11 items-center rounded-full bg-linear-to-r from-gradient-start to-gradient-end px-5 text-small font-semibold text-on-gradient"
        >
          Ver proyectos
        </Link>
      </main>
    </>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const study = project ? getCaseStudy(caseStudies, slug) : null;
  const headingRef = useRef(null);

  // Título de la pestaña propio de la página
  useEffect(() => {
    const previous = document.title;
    document.title = project && study
      ? `${project.name}: caso de estudio | Ricardo González`
      : `Caso no encontrado | Ricardo González`;
    return () => {
      document.title = previous;
    };
  }, [project, study]);

  // Al llegar desde otra ruta, el foco va al título: el lector de pantalla
  // anuncia la página nueva y el teclado empieza arriba
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  if (!project || !study) return <CaseNotFound />;

  const nextProject = getNextProject(listedProjects, slug);
  const nextIndex = listedProjects.findIndex((item) => item.slug === nextProject.slug);

  return (
    <>
      <CaseNav projectName={project.name} />
      <main className="wrapper flex flex-col gap-16 py-10 lg:gap-24 lg:py-16">
        {/* CABECERA */}
        <div className="flex flex-col gap-10 lg:gap-14">
          <header className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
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
                <Meta label="rol">{study.role}</Meta>
                <Meta label="duración">{study.duration}</Meta>
                <div className="col-span-2">
                  <Meta label="stack">{project.stack.join(", ")}</Meta>
                </div>
              </dl>
              <ProjectActions project={project} />
            </div>
          </header>

          <CaseHeroFrame project={project} image={study.image} />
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
