import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { getOutputLabel } from "../utils/projects";
import { ProjectActions, StackChips } from "./ProjectParts";

// Filas expandibles para móvil y tablet (acordeón: una abierta a la vez).
// El panel siempre existe en el DOM y se oculta con `hidden`, así
// aria-controls nunca apunta a un elemento que no existe.
// `order`: todos los proyectos de la lista, para numerar por impacto.
export default function ProjectRows({ projects, order, types }) {
  const [openSlug, setOpenSlug] = useState(null);

  return (
    <ul className="flex flex-col border-t border-line">
      {projects.map((project) => {
        const open = project.slug === openSlug;
        const panelId = `fila-${project.slug}`;

        return (
          <li key={project.slug} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenSlug(open ? null : project.slug)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left"
              >
                <span className="flex flex-col gap-0.5">
                  <span className="flex gap-3 font-mono text-meta text-content-muted">
                    <span>{getOutputLabel(order.indexOf(project))}</span>
                    <span>{types[project.type].label}</span>
                  </span>
                  <span className="text-block font-semibold text-content">
                    {project.name}
                  </span>
                </span>
                <FiChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-content-muted transition-transform duration-150 ease-out ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>

            <div id={panelId} hidden={!open} className="flex flex-col gap-4 pb-5">
              <p className="text-body text-content-soft">{project.summary}</p>
              <StackChips stack={project.stack} />
              <ProjectActions project={project} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
