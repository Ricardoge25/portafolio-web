import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, projectTypes } from "../data/projects";
import { useContent } from "../i18n/useContent";
import { useTranslation } from "react-i18next";
import {
  findProjectErrors,
  getFeaturedProject,
  getListedProjects,
  getProjectStatus,
} from "../utils/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import ProjectList from "./ProjectList";
import ProjectDetail from "./ProjectDetail";
import ProjectRows from "./ProjectRows";

// Aviso solo en desarrollo: si hay un dato mal escrito, aparece en la consola.
// Se revisa el español, que es la fuente; el inglés solo añade textos.
if (import.meta.env.DEV) {
  const errors = findProjectErrors(projects, projectTypes);
  if (errors.length > 0) {
    console.error(`Revisa src/data/projects.js:\n- ${errors.join("\n- ")}`);
  }
}

// El slug del destacado no depende del idioma: sirve de selección inicial
const initialSlug = getFeaturedProject(getListedProjects(projects)).slug;
const DETAIL_ID = "proyecto-detalle";

export default function Projects() {
  // Datos y textos en el idioma activo (los imports de arriba son el español
  // y solo se usan para el aviso de desarrollo y la selección inicial)
  const { t } = useTranslation();
  const { site, projects: localizedProjects, projectTypes: types } =
    useContent();
  const listedProjects = getListedProjects(localizedProjects);
  // Escritorio (lg, 64rem): lista y detalle. Debajo: acordeón de filas.
  // Se monta solo una de las dos, así no se duplican ids ni imágenes.
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  // Solo se guarda el slug: el proyecto completo se deriva de los datos
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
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
              {t("projects.title")}
            </h2>
            {/* La "consulta" al modelo */}
            <p className="font-mono text-meta text-content-muted">
              <span aria-hidden="true" className="text-accent">
                &gt;{" "}
              </span>
              {t("projects.query")}{" "}
              <span className="whitespace-nowrap text-content">
                {t("projects.resultCount", { count: total })}
              </span>
            </p>
          </div>

          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-1 text-small text-content-soft transition-colors duration-150 ease-out hover:text-accent"
          >
            {t("projects.allRepos")}
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only">{t("projects.newTab")}</span>
          </a>
        </div>

        {/* LISTA Y DETALLE: en dos columnas desde 1024 px */}
        {isDesktop ? (
          <div className="grid grid-cols-[22.5rem_minmax(0,1fr)] gap-8">
            <ProjectList
              projects={listedProjects}
              types={types}
              selectedSlug={selectedSlug}
              onSelect={handleSelect}
              detailId={DETAIL_ID}
            />
            {/* Los lectores de pantalla no ven que el panel cambió: se lo
                decimos. Vacío hasta la primera selección, para no hablar
                al cargar la página. */}
            <p className="sr-only" aria-live="polite">
              {hasSelected &&
                t("projects.showing", {
                  name: selectedProject.name,
                  status: getProjectStatus(selectedProject, types),
                })}
            </p>
            {/* key: al cambiar de proyecto el panel se vuelve a montar y
                el fundido se repite */}
            <ProjectDetail
              key={selectedProject.slug}
              id={DETAIL_ID}
              project={selectedProject}
              types={types}
              fade={hasSelected}
            />
          </div>
        ) : (
          // Móvil y tablet: todos los proyectos son filas de un acordeón y
          // el destacado arranca abierto
          <ProjectRows
            projects={listedProjects}
            types={types}
            initialSlug={initialSlug}
          />
        )}
      </div>
    </section>
  );
}
