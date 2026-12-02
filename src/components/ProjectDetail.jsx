import {
  BrowserFrame,
  ProjectActions,
  ProjectStatus,
  StackChips,
} from "./ProjectParts";

// `fade`: aparece con fundido (solo después de que el usuario cambia de proyecto,
// no al cargar la página).
export default function ProjectDetail({ id, project, types, fade }) {
  return (
    // De 1280 px en adelante, captura y texto van lado a lado
    <article
      id={id}
      className={`${fade ? "motion-safe:animate-panel-in " : ""}grid content-center items-center gap-6 rounded-panel border border-line bg-surface p-4 sm:p-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]`}
    >
      <BrowserFrame project={project} />

      <div className="flex flex-col gap-4">
        <ProjectStatus project={project} types={types} />

        <h3 className="text-feature font-semibold">{project.name}</h3>
        <p className="text-body text-content-soft">{project.description}</p>

        <StackChips stack={project.stack} />
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
