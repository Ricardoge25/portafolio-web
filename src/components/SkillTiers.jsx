import { groupSkillsByLevel } from "../utils/skills";
import { useTranslation } from "react-i18next";

const RAMP_COLOR = {
  produccion: "text-accent",
  soltura: "text-level-proficient",
  aprendiendo: "text-content-muted",
};

// Stack para móvil y tablet: el mapa no cabe, así que el nivel manda y la
// posición desaparece. Muestra los tres niveles, sin filtros.
export default function SkillTiers({ skills, levels }) {
  const { t } = useTranslation();
  const tiers = groupSkillsByLevel(skills, levels);

  return (
    <ul className="flex flex-col gap-4">
      {tiers.map(({ key, level, items }) => (
        <li
          key={key}
          className="flex flex-col gap-4 rounded-panel border border-line p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col">
              <h3 className="text-block font-semibold">{level.name}</h3>
              <p className="text-small text-content-muted">{level.hint}</p>
            </div>
            <span
              aria-hidden="true"
              className={`font-mono text-block tracking-widest ${RAMP_COLOR[key]}`}
            >
              {level.ramp}
            </span>
          </div>

          <ul
            aria-label={t("skills.tierLabel", { level: level.name })}
            className="flex flex-wrap gap-2"
          >
            {items.map(({ name }) => (
              <li
                key={name}
                className="rounded-field bg-raised px-3 py-1.5 text-small text-content"
              >
                {name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
