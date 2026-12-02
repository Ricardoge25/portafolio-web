import { useEffect, useRef, useState } from "react";
import { useContent } from "../i18n/useContent";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { buildProgressBar } from "../utils/experience";
import { useTranslation } from "react-i18next";

// Piezas que comparten la vista de escritorio (línea de tiempo y paneles)
// y la de móvil y tablet (acordeón).

const BAR_WIDTH = 14;
const BAR_TICK_MS = 180;
// Con reduced motion la barra se queda quieta, a mitad
const BAR_STILL_STEP = 9;

// "entrenando [▓▓▓░░░]": la barra avanza sola. Se detiene fuera de pantalla
// y con prefers-reduced-motion. Es decorativa: los lectores de pantalla solo
// oyen "entrenando".
export function TrainingBar() {
  const { t } = useTranslation();
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState(BAR_STILL_STEP);
  const [inView, setInView] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting)
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    const id = setInterval(
      () => setStep((current) => (current + 1) % (BAR_WIDTH + 1)),
      BAR_TICK_MS
    );
    return () => clearInterval(id);
  }, [reducedMotion, inView]);

  return (
    <p ref={ref} className="mt-2 text-accent">
      {t("experience.training")}{" "}
      <span aria-hidden="true">
        {buildProgressBar(reducedMotion ? BAR_STILL_STEP : step, BAR_WIDTH)}
      </span>
    </p>
  );
}

// Líneas del registro (training.log). Cada símbolo se acompaña de su
// significado para los lectores de pantalla.
export function EpochLog({ epoch }) {
  const { logMarks } = useContent();

  return (
    <div className="flex flex-col gap-1 font-mono text-small">
      <ul className="flex flex-col gap-2">
        {epoch.log.map(({ kind, text }) => {
          const mark = logMarks[kind];

          return (
            <li key={text} className="grid grid-cols-[1.25rem_1fr] gap-2">
              <span aria-hidden="true" className={mark.tone}>
                {mark.symbol}
              </span>
              <span className="text-content-soft">
                <span className="sr-only">{mark.label}: </span>
                {text}
              </span>
            </li>
          );
        })}
      </ul>
      {epoch.current && <TrainingBar />}
    </div>
  );
}

export function EpochStack({ stack }) {
  const { t } = useTranslation();

  return (
    <ul aria-label={t("experience.technologies")} className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-line-strong px-3 py-1 font-mono text-meta text-content-soft"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
