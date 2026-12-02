import { getOutputLabel } from "../utils/projects";
import { useTranslation } from "react-i18next";

// Lista de proyectos seleccionables. No guarda estado: recibe cuál está
// seleccionado y avisa a su padre cuando el usuario elige otro.
export default function ProjectList({
  projects,
  types,
  selectedSlug,
  onSelect,
  detailId,
}) {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-col gap-2">
      {projects.map((project, index) => {
        const selected = project.slug === selectedSlug;

        return (
          <li key={project.slug}>
            <button
              type="button"
              aria-pressed={selected}
              aria-controls={detailId}
              onClick={() => onSelect(project.slug)}
              className={`flex w-full cursor-pointer flex-col gap-1 rounded-panel border px-4 py-4 text-left transition-colors duration-150 ease-out ${
                selected
                  ? "border-gradient-start bg-surface"
                  : "border-line hover:bg-raised"
              }`}
            >
              <span className="flex justify-between gap-4 font-mono text-meta text-content-muted">
                <span>{getOutputLabel(index, t("projects.output"))}</span>
                <span>{types[project.type].label}</span>
              </span>
              <span className="text-block font-semibold text-content">
                {project.name}
              </span>
              <span className="text-small text-content-muted">
                {project.summary}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
