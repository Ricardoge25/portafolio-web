import { getEpochLabel } from "../utils/experience";
import { useContent } from "../i18n/useContent";
import { EpochLog, EpochStack } from "./EpochParts";
import { useTranslation } from "react-i18next";

// El punto marca el estado: seleccionada (gradiente), actual (punteado) o
// una época pasada (anillo).
function dotClass(epoch, selected) {
  if (selected) {
    return "bg-linear-to-br from-gradient-start to-gradient-end ring-[6px] ring-page";
  }
  if (epoch.current) return "border-[1.5px] border-dashed border-accent bg-page";
  return "border-[1.5px] border-line-strong bg-page";
}

// Escritorio: épocas en una línea horizontal y, debajo, el registro y lo
// aprendido de la época seleccionada. No guarda estado: lo recibe del padre.
export default function EpochTimeline({
  epochs,
  allEpochs,
  selectedId,
  onSelect,
  panelId,
  hasSelected,
}) {
  const { t } = useTranslation();
  const { experienceIntro } = useContent();
  const selected = epochs.find((epoch) => epoch.id === selectedId);

  return (
    <div className="flex flex-col gap-10">
      <ol
        style={{ gridTemplateColumns: `repeat(${epochs.length}, minmax(0, 1fr))` }}
        className="relative grid gap-4"
      >
        {/* La línea del tiempo, detrás de los puntos: va del primero al último
            (el último punto está a 12 px del inicio de su columna) */}
        <span
          aria-hidden="true"
          style={{
            right: `calc((100% - ${(epochs.length - 1) * 16}px) / ${epochs.length} - 0.75rem)`,
          }}
          className="absolute top-3 left-3 h-px bg-line-strong"
        />
        {epochs.map((epoch) => {
          const isSelected = epoch.id === selectedId;

          return (
            <li key={epoch.id} className="relative">
              <button
                type="button"
                aria-pressed={isSelected}
                aria-controls={panelId}
                onClick={() => onSelect(epoch.id)}
                className="flex w-full cursor-pointer flex-col items-start gap-3 text-left"
              >
                <span
                  aria-hidden="true"
                  className={`size-6 shrink-0 rounded-full ${dotClass(epoch, isSelected)}`}
                />
                <span className="font-mono text-meta text-content-muted">
                  {getEpochLabel(allEpochs, epoch, t("experience.epoch"))}, {epoch.when}
                </span>
                <span
                  className={`text-block font-semibold ${
                    isSelected ? "text-content" : "text-content-soft"
                  }`}
                >
                  {epoch.role}
                </span>
                <span className="text-small text-content-soft">{epoch.org}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* key: al cambiar de época el panel se vuelve a montar y el fundido
          se repite. Sin fundido hasta que la persona elige. */}
      <div
        key={selected.id}
        id={panelId}
        className={`grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] ${
          hasSelected ? "motion-safe:animate-panel-in" : ""
        }`}
      >
        <div className="overflow-hidden rounded-panel border border-line bg-surface">
          <div className="flex justify-between border-b border-line px-5 py-3 font-mono text-meta text-content-muted">
            <span>{t("experience.log")}</span>
            <span>{getEpochLabel(allEpochs, selected, t("experience.epoch"))}</span>
          </div>
          <div className="p-5">
            <EpochLog epoch={selected} />
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-panel border border-line p-6">
          <h3 className="text-block font-semibold">
            {experienceIntro.learnTitle}
          </h3>
          <p className="text-body text-content-soft">{selected.learn}</p>
          <div className="mt-auto pt-2">
            <EpochStack stack={selected.stack} />
          </div>
        </div>
      </div>
    </div>
  );
}
