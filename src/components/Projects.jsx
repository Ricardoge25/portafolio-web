import { FiArrowUpRight } from "react-icons/fi";
import { projects, projectTypes } from "../data/projects";
import { site } from "../data/site";
import { findProjectErrors, getListedProjects } from "../utils/projects";

// Aviso solo en desarrollo: si hay un dato mal escrito, aparece en la consola.
if (import.meta.env.DEV) {
  const errors = findProjectErrors(projects, projectTypes);
  if (errors.length > 0) {
    console.error(`Revisa src/data/projects.js:\n- ${errors.join("\n- ")}`);
  }
}

// Fuera del componente: los datos no cambian mientras la página está abierta
const listedProjects = getListedProjects(projects);

export default function Projects() {
  const total = listedProjects.length;

  return (
    // -mt-8 pt-8: al navegar a la sección, el título no queda pegado
    // a la barra, y la separación visual con el hero no cambia
    <section
      id="Proyectos"
      aria-labelledby="proyectos-titulo"
      className="-mt-8 pt-8 pb-section"
    >
      <div className="wrapper flex flex-col gap-10">
        {/* ENCABEZADO */}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex flex-col gap-3">
            <h2
              id="proyectos-titulo"
              className="font-mono text-section font-extrabold tracking-tighter"
            >
              Proyectos
            </h2>
            {/* La "consulta" al modelo */}
            <p className="font-mono text-meta text-content-muted">
              <span aria-hidden="true" className="text-accent">
                &gt;{" "}
              </span>
              mostrar proyectos --orden=impacto{" "}
              <span className="whitespace-nowrap text-content">
                {total} {total === 1 ? "resultado" : "resultados"}
              </span>
            </p>
          </div>

          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-1 text-small text-content-soft transition-colors duration-150 ease-out hover:text-accent"
          >
            Todos mis repositorios en GitHub
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
