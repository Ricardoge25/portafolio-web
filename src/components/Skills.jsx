import { useState } from "react";
import { areas, levels, skills } from "../data/skills";
import { countByLevel, findSkillErrors } from "../utils/skills";
import { useContent } from "../i18n/useContent";
import { useMediaQuery } from "../hooks/useMediaQuery";
import SkillFilters from "./SkillFilters";
import SkillMap from "./SkillMap";
import SkillTiers from "./SkillTiers";
import { useTranslation } from "react-i18next";

// Aviso solo en desarrollo: si hay un dato mal escrito, aparece en la consola.
// Se revisa el español, que es la fuente.
if (import.meta.env.DEV) {
  const errors = findSkillErrors(skills, levels, areas);
  if (errors.length > 0) {
    console.error(`Revisa src/data/skills.js:\n- ${errors.join("\n- ")}`);
  }
}

export default function Skills() {
  // Datos y textos en el idioma activo
  const { t } = useTranslation();
  const { stackIntro, levels: localizedLevels, areas: localizedAreas, skills: localizedSkills } = useContent();
  const counts = countByLevel(localizedSkills, localizedLevels);

  // Escritorio (lg, 64rem): mapa con filtros. Debajo: grupos por nivel.
  // Se monta solo una de las dos vistas.
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const [filter, setFilter] = useState("all");
  // false hasta que el usuario filtra: así no se anuncia nada al cargar
  const [hasFiltered, setHasFiltered] = useState(false);

  function handleFilter(next) {
    setFilter(next);
    setHasFiltered(true);
  }

  const header = (
    <div className="flex flex-col gap-4">
      <h2
        id="stack-titulo"
        className="font-mono text-section font-extrabold tracking-tighter"
      >
        {stackIntro.title}
      </h2>
      <p className="text-body text-content-soft">
        {isDesktop ? stackIntro.text : stackIntro.mobileText}
      </p>
    </div>
  );

  return (
    // -mt-8 pt-8: al navegar a la sección, el título no queda pegado a la barra
    <section
      id="Habilidades"
      aria-labelledby="stack-titulo"
      className="-mt-8 pt-8 pb-section"
    >
      <div className="wrapper">
        {isDesktop ? (
          <div className="grid grid-cols-[21.25rem_minmax(0,1fr)] items-start gap-12">
            <div className="flex flex-col gap-6">
              {header}
              <SkillFilters
                counts={counts}
                filter={filter}
                onChange={handleFilter}
                levels={localizedLevels}
              />
            </div>
            <SkillMap
              skills={localizedSkills}
              levels={localizedLevels}
              areas={localizedAreas}
              filter={filter}
            />
            {/* Los lectores de pantalla no ven el atenuado: se lo decimos */}
            <p className="sr-only" aria-live="polite">
              {hasFiltered &&
                t("skills.showing", {
                  total: counts[filter],
                  what:
                    filter === "all"
                      ? t("skills.all")
                      : localizedLevels[filter].name,
                })}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {header}
            <SkillTiers skills={localizedSkills} levels={localizedLevels} />
          </div>
        )}
      </div>
    </section>
  );
}
