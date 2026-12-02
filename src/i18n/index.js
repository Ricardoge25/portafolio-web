import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import es from "../locales/es.json";
import en from "../locales/en.json";

// Idiomas disponibles. El primero es el de respaldo.
export const LANGUAGES = ["es", "en"];

// Textos de interfaz (src/locales/*.json): botones, etiquetas, avisos para
// lectores de pantalla. El contenido largo (proyectos, stack, experiencia...)
// vive en src/data, con su traducción en src/data/en (ver i18n/content.js).
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { es: { translation: es }, en: { translation: en } },
    supportedLngs: LANGUAGES,
    fallbackLng: "es",
    // "en-US" se resuelve como "en"
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    interpolation: { escapeValue: false }, // React ya escapa
    detection: {
      // 1. lo que la persona eligió, 2. el idioma del navegador
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "lang",
      // No se guarda al detectar: la elección la guarda LanguageToggle,
      // así sin elección se sigue al navegador
      caches: [],
    },
  });

// El documento declara su idioma (lectores de pantalla, traductores,
// corrector) y la pestaña lleva el título y la descripción de ese idioma.
function syncDocument(lng) {
  const lang = LANGUAGES.includes(lng) ? lng : "es";
  document.documentElement.lang = lang;
  document.title = i18n.t("meta.title", { lng: lang });
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", i18n.t("meta.description", { lng: lang }));
}

i18n.on("languageChanged", syncDocument);
syncDocument(i18n.resolvedLanguage);

export default i18n;
