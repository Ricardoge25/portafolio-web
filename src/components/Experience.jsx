import { useState } from "react";
import { epochs as spanishEpochs, logMarks as spanishLogMarks } from "../data/experience";
import { useContent } from "../i18n/useContent";
import { useTranslation } from "react-i18next";
import {
  findEpochErrors,
  getCurrentEpoch,
  getEpochLabel,
  getVisibleEpochs,
} from "../utils/experience";
import { useMediaQuery } from "../hooks/useMediaQuery";
import EpochAccordion from "./EpochAccordion";
import EpochTimeline from "./EpochTimeline";

// Aviso solo en desarrollo: si hay un dato mal escrito, aparece en la consola.
// Se revisa el español, que es la fuente.
if (import.meta.env.DEV) {
  const errors = findEpochErrors(spanishEpochs, spanishLogMarks);
  if (errors.length > 0) {
    console.error(`Revisa src/data/experience.js:\n- ${errors.join("\n- ")}`);
  }
}

// El id de la época actual no depende del idioma: sirve de selección inicial
const initialId = getCurrentEpoch(getVisibleEpochs(spanishEpochs)).id;
const PANEL_ID = "epoca-detalle";

export default function Experience() {
  // Datos y textos en el idioma activo
  const { t } = useTranslation();
  const { epochs, experienceIntro } = useContent();
  const visibleEpochs = getVisibleEpochs(epochs);
  // Escritorio (lg, 64rem): línea de tiempo. Debajo: acordeón vertical.
  // Se monta solo una de las dos vistas.
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const [selectedId, setSelectedId] = useState(initialId);
  // false hasta que el usuario elige: así ni el fundido ni el anuncio
  // ocurren al cargar la página
  const [hasSelected, setHasSelected] = useState(false);

  function handleSelect(id) {
    setSelectedId(id);
    setHasSelected(true);
  }

  const selected = visibleEpochs.find((epoch) => epoch.id === selectedId);

  return (
    // -mt-8 pt-8: al navegar a la sección, el título no queda pegado a la barra
    <section
      id="Experiencia"
      aria-labelledby="experiencia-titulo"
      className="-mt-8 pt-8 pb-section"
    >
      <div className="wrapper flex flex-col gap-10">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="flex flex-col gap-3">
            <h2
              id="experiencia-titulo"
              className="font-mono text-section font-extrabold tracking-tighter"
            >
              {experienceIntro.title}
            </h2>
            <p className="text-body text-content-soft">{experienceIntro.text}</p>
          </div>
          <p className="font-mono text-small text-content-muted">
            {experienceIntro.summary}
          </p>
        </div>

        {isDesktop ? (
          <>
            <EpochTimeline
              epochs={visibleEpochs}
              allEpochs={epochs}
              selectedId={selectedId}
              onSelect={handleSelect}
              panelId={PANEL_ID}
              hasSelected={hasSelected}
            />
            {/* Los lectores de pantalla no ven que el panel cambió: se lo
                decimos. Vacío hasta la primera selección. */}
            <p className="sr-only" aria-live="polite">
              {hasSelected &&
                t("experience.showing", {
                  label: getEpochLabel(epochs, selected, t("experience.epoch")),
                  role: selected.role,
                  org: selected.org,
                })}
            </p>
          </>
        ) : (
          <EpochAccordion
            epochs={visibleEpochs}
            allEpochs={epochs}
            initialId={initialId}
          />
        )}
      </div>
    </section>
  );
}
