import { useState } from "react";
import { getEpochLabel } from "../utils/experience";
import { useContent } from "../i18n/useContent";
import { EpochLog, EpochStack } from "./EpochParts";
import { useTranslation } from "react-i18next";

function dotClass(epoch, open) {
  if (open) return "bg-linear-to-br from-gradient-start to-gradient-end";
  if (epoch.current) return "border-[1.5px] border-dashed border-accent bg-page";
  return "border-[1.5px] border-line-strong bg-page";
}

// Móvil y tablet: lista vertical con una línea y un punto por época. Tocar
// una abre su registro debajo (acordeón: una abierta a la vez). Abre y cierra
// con grid-template-rows (0fr -> 1fr); mientras está cerrado, `inert` saca
// el contenido del teclado y de los lectores de pantalla.
export default function EpochAccordion({ epochs, allEpochs, initialId }) {
  const { t } = useTranslation();
  const { experienceIntro } = useContent();
  const [openId, setOpenId] = useState(initialId);
  // Lo más reciente arriba, como en el lienzo
  const ordered = [...epochs].reverse();

  return (
    <ol className="ml-1.5 flex flex-col border-l border-line-strong">
      {ordered.map((epoch) => {
        const open = epoch.id === openId;
        const buttonId = `epoca-boton-${epoch.id}`;
        const panelId = `epoca-${epoch.id}`;

        return (
          <li key={epoch.id} className="relative pb-4 pl-5 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-1 -left-1.5 size-3 rounded-full ${dotClass(epoch, open)}`}
            />
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : epoch.id)}
                className="flex min-h-11 w-full cursor-pointer flex-col items-start gap-0.5 text-left"
              >
                <span className="font-mono text-meta text-content-muted">
                  {getEpochLabel(allEpochs, epoch, t("experience.epoch"))}, {epoch.when}
                </span>
                <span className="text-body font-semibold text-content">
                  {epoch.role}
                </span>
                <span className="text-small text-content-soft">{epoch.org}</span>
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
                <div className="flex flex-col gap-4 pt-3 pb-2">
                  <div className="rounded-panel border border-line bg-surface p-4">
                    <p className="mb-3 font-mono text-meta text-content-muted">
                      {t("experience.log")}
                    </p>
                    <EpochLog epoch={epoch} />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h4 className="text-body font-semibold">
                      {experienceIntro.learnTitle}
                    </h4>
                    <p className="text-body text-content-soft">{epoch.learn}</p>
                    <EpochStack stack={epoch.stack} />
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
