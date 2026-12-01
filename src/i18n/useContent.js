import { useTranslation } from "react-i18next";
import { getContent } from "./content";

// Contenido (site, projects, skills, epochs...) en el idioma activo. Los textos
// de interfaz se piden con `t()` de react-i18next. El hook se suscribe al
// idioma: al cambiarlo, el componente se vuelve a pintar.
// El objeto es estable mientras no cambie el idioma.
export function useContent() {
  const { i18n } = useTranslation();
  return getContent(i18n.resolvedLanguage);
}
