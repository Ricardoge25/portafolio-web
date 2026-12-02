import { getAreaLabels, getMapPoints } from "../utils/skills";
import { useTranslation } from "react-i18next";

// Fondo de puntos del "espacio de embeddings"
const DOTS =
  "bg-[radial-gradient(var(--theme-line)_1px,transparent_1px)] bg-size-[18px_18px]";

// El nivel se ve en la forma del punto, no solo en el color:
// relleno con gradiente, anillo, o anillo punteado.
const MARKER = {
  produccion: {
    dot: "size-4 bg-linear-to-br from-gradient-start to-gradient-end shadow-[0_0_18px_color-mix(in_srgb,var(--color-gradient-end)_45%,transparent)]",
    label: "text-body font-semibold text-content",
  },
  soltura: {
    dot: "size-3 border-2 border-level-proficient",
    label: "text-small font-medium text-content-soft",
  },
  aprendiendo: {
    dot: "size-2.5 border-[1.5px] border-dashed border-content-muted",
    label: "text-small text-content-muted",
  },
};

// Mapa del stack para escritorio. Las posiciones se calculan en
// utils/skills.js; aquí solo se dibujan. `filter` atenúa lo que no coincide.
export default function SkillMap({ skills, levels, areas, filter }) {
  const { t } = useTranslation();
  const points = getMapPoints(skills, levels, areas);
  const areaLabels = getAreaLabels(skills, areas);

  return (
    <div
      className={`relative aspect-4/3 overflow-hidden rounded-panel border border-line bg-surface ${DOTS}`}
    >
      {/* Ejes decorativos del "espacio" */}
      <span
        aria-hidden="true"
        className="absolute top-4 left-5 font-mono text-meta text-content-muted"
      >
        dim_1
      </span>
      <span
        aria-hidden="true"
        className="absolute right-5 bottom-3.5 font-mono text-meta text-content-muted"
      >
        dim_2
      </span>

      {/* Nombre de cada área, en el centro de su grupo */}
      {areaLabels.map(({ key, label, x, y }) => (
        <span
          key={key}
          aria-hidden="true"
          style={{ left: `${x}%`, top: `${y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-meta text-content-muted"
        >
          {label}
        </span>
      ))}

      {/* La lista real: cada punto dice su nivel a los lectores de pantalla */}
      <ul aria-label={t("skills.mapLabel")}>
        {points.map(({ name, level, area, x, y }) => {
          const marker = MARKER[level];
          const dimmed = filter !== "all" && filter !== level;

          return (
            <li
              key={name}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute flex -translate-y-1/2 items-center gap-2 whitespace-nowrap transition-opacity duration-250 ease-out motion-reduce:transition-none ${
                dimmed ? "opacity-15" : "opacity-100"
              }`}
            >
              <span
                aria-hidden="true"
                className={`shrink-0 rounded-full ${marker.dot}`}
              />
              <span className={marker.label}>
                {name}
                <span className="sr-only">
                  , {levels[level].name}, {areas[area].label}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
