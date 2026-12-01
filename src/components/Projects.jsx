import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, projectTypes } from "../data/projects";
import { site } from "../data/site";
import {
  findProjectErrors,
  getFeaturedProject,
  getListedProjects,
  getOutputLabel,
  getProjectStatus,
} from "../utils/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import ProjectList from "./ProjectList";
import ProjectDetail from "./ProjectDetail";
import ProjectRows from "./ProjectRows";

// Aviso solo en desarrollo: si hay un dato mal escrito, aparece en la consola.
if (import.meta.env.DEV) {
  const errors = findProjectErrors(projects, projectTypes);
  if (errors.length > 0) {
    console.error(`Revisa src/data/projects.js:\n- ${errors.join("\n- ")}`);
  }
}

// Fuera del componente: los datos no cambian mientras la página está abierta
const listedProjects = getListedProjects(projects);
const featuredProject = getFeaturedProject(listedProjects);
const otherProjects = listedProjects.filter(
  (project) => project.slug !== featuredProject.slug
);
const DETAIL_ID = "proyecto-detalle";

export default function Projects() {
  // Escritorio (lg, 64rem): lista y detalle. Debajo: tarjeta y filas.
  // Se monta solo una de las dos, así no se duplican ids ni imágenes.
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  // Solo se guarda el slug: el proyecto completo se deriva de los datos
  const [selectedSlug, setSelectedSlug] = useState(featuredProject.slug);
  // false hasta que el usuario elige: así ni el fundido ni el anuncio
  // ocurren al cargar la página
  const [hasSelected, setHasSelected] = useState(false);

  function handleSelect(slug) {
    setSelectedSlug(slug);
    setHasSelected(true);
  }
  const selectedProject = listedProjects.find(
    (project) => project.slug === selectedSlug
  );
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

        {/* LISTA Y DETALLE: en dos columnas desde 1024 px */}
        {isDesktop ? (
          <div className="grid grid-cols-[22.5rem_minmax(0,1fr)] gap-8">
            <ProjectList
              projects={listedProjects}
              types={projectTypes}
              selectedSlug={selectedSlug}
              onSelect={handleSelect}
              detailId={DETAIL_ID}
            />
            {/* Los lectores de pantalla no ven que el panel cambió: se lo
                decimos. Vacío hasta la primera selección, para no hablar
                al cargar la página. */}
            <p className="sr-only" aria-live="polite">
              {hasSelected &&
                `Mostrando ${selectedProject.name}. ${getProjectStatus(
                  selectedProject,
                  projectTypes
                )}.`}
            </p>
            {/* key: al cambiar de proyecto el panel se vuelve a montar y
                el fundido se repite */}
            <ProjectDetail
              key={selectedProject.slug}
              id={DETAIL_ID}
              project={selectedProject}
              types={projectTypes}
              fade={hasSelected}
            />
          </div>
        ) : (
          // Móvil y tablet: el destacado es una tarjeta grande y los demás,
          // filas que se expanden
          <div className="flex flex-col gap-6">
            <ProjectDetail
              id={DETAIL_ID}
              project={featuredProject}
              types={projectTypes}
              label={getOutputLabel(listedProjects.indexOf(featuredProject))}
            />
            {otherProjects.length > 0 && (
              <ProjectRows
                projects={otherProjects}
                order={listedProjects}
                types={projectTypes}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
