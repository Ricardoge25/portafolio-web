import { useTranslation } from "react-i18next";

// Color de la rampa ASCII de cada filtro (tokens, sin colores fijos)
const RAMP_COLOR = {
  all: "text-content-muted",
  produccion: "text-accent",
  soltura: "text-level-proficient",
  aprendiendo: "text-content-muted",
};

// Filtros por nivel. No guarda estado: el padre decide cuál está activo.
export default function SkillFilters({ counts, filter, onChange, levels }) {
  const { t } = useTranslation();
  const options = [
    {
      key: "all",
      name: t("skills.filterAll"),
      hint: t("skills.allHint", { total: counts.all }),
      ramp: "····",
    },
    ...Object.entries(levels).map(([key, level]) => ({
      key,
      name: level.name,
      hint: level.hint,
      ramp: level.ramp,
    })),
  ];

  return (
    <div role="group" aria-label={t("skills.filterLabel")} className="flex flex-col gap-2">
      {options.map(({ key, name, hint, ramp }) => {
        const selected = filter === key;

        return (
          <button
            key={key}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(key)}
            className={`flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-panel border px-4 py-3 text-left transition-colors duration-150 ease-out ${
              selected
                ? "border-gradient-start bg-surface"
                : "border-line hover:bg-raised"
            }`}
          >
            {/* La rampa es decoración: el nombre ya dice el nivel */}
            <span
              aria-hidden="true"
              className={`w-16 shrink-0 font-mono text-block tracking-widest ${RAMP_COLOR[key]}`}
            >
              {ramp}
            </span>
            <span className="flex flex-col">
              <span className="text-body font-semibold text-content">{name}</span>
              <span className="text-small text-content-muted">{hint}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
