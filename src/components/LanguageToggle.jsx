import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../i18n";

// Nombre de cada idioma escrito en ese mismo idioma, para quien lo busca.
const NAMES = { es: "Español", en: "English" };

// Selector ES / EN: dos botones con aria-pressed, cada uno de al menos 44 px.
// El atributo `lang` hace que el lector de pantalla pronuncie cada nombre
// con su acento.
export default function LanguageToggle() {
  const { t, i18n } = useTranslation();

  function handleChange(code) {
    i18n.changeLanguage(code);
    // Solo se guarda cuando la persona elige: sin elección se sigue al navegador
    try {
      localStorage.setItem("lang", code);
    } catch {
      /* localStorage no disponible: el cambio vale solo para esta visita */
    }
  }

  return (
    <div
      role="group"
      aria-label={t("header.language")}
      className="inline-flex rounded-full border border-line-strong"
    >
      {LANGUAGES.map((code) => {
        const selected = code === i18n.resolvedLanguage;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={selected}
            aria-label={NAMES[code]}
            onClick={() => handleChange(code)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2 font-mono text-meta font-bold uppercase transition-colors duration-150 ease-out ${
              selected
                ? "bg-linear-to-r from-gradient-start to-gradient-end text-on-gradient"
                : "text-content-soft hover:bg-raised"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
