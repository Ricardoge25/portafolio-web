import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { getOutputLabel } from "../utils/projects";
import { useTranslation } from "react-i18next";
import {
  BrowserFrame,
  ProjectActions,
  ProjectStatus,
  StackChips,
} from "./ProjectParts";

// Acordeón para móvil y tablet: una fila abierta a la vez. Arranca con
// `initialSlug` abierto (el destacado) y se puede cerrar tocándola de nuevo.
//
// Abrir y cerrar se anima con grid-template-rows (0fr -> 1fr): el alto pasa
// de 0 al alto real sin medirlo con JavaScript. Mientras está cerrado, el
// contenido sigue en el DOM, así que `inert` lo saca del teclado y de los
// lectores de pantalla.
export default function ProjectRows({ projects, types, initialSlug }) {
  const { t } = useTranslation();
  const [openSlug, setOpenSlug] = useState(initialSlug);

  return (
    <ul className="flex flex-col border-t border-line">
      {projects.map((project, index) => {
        const open = project.slug === openSlug;
        const buttonId = `fila-boton-${project.slug}`;
        const panelId = `fila-${project.slug}`;

        return (
          <li key={project.slug} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenSlug(open ? null : project.slug)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
              >
                <span className="flex flex-col gap-1">
                  <span className="flex gap-3 font-mono text-meta text-content-muted">
                    <span>{getOutputLabel(index, t("projects.output"))}</span>
                    <span>{types[project.type].label}</span>
                  </span>
                  <span className="text-block font-semibold text-content">
                    {project.name}
                  </span>
                  <span className="text-small text-content-muted">
                    {project.summary}
                  </span>
                </span>
                <FiChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-content-muted transition-transform duration-250 ease-out motion-reduce:transition-none ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={`grid transition-[grid-template-rows] duration-250 ease-out motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              {/* -mx-1 px-1: deja sitio al anillo de foco, que overflow-hidden
                  recortaría en los bordes */}
              <div
                className={`-mx-1 min-h-0 overflow-hidden px-1 transition-opacity duration-250 ease-out motion-reduce:transition-none ${
                  open ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex flex-col gap-4 pb-6">
                  <BrowserFrame project={project} />
                  <ProjectStatus project={project} types={types} />
                  <p className="text-body text-content-soft">
                    {project.description}
                  </p>
                  <StackChips stack={project.stack} />
                  <ProjectActions project={project} />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
