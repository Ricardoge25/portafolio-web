import { Link } from "react-router";
import { useContent } from "../i18n/useContent";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";
import { useTranslation } from "react-i18next";

// Navegación de la página de caso de estudio: logo, migas y volver.
export default function CaseNav({ projectName }) {
  const { t } = useTranslation();
  const { site } = useContent();
  
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      <div className="wrapper flex h-16 items-center justify-between gap-4 lg:h-18">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center font-mono text-body font-bold text-content"
        >
          {site.handle}
        </Link>

        {/* Migas: solo desde lg; debajo el nombre ya está en el título y
            el espacio de la barra lo ocupan los controles */}
        <nav aria-label={t("caseStudy.breadcrumbs")} className="hidden min-w-0 lg:block">
          <ol className="flex items-center gap-2 font-mono text-meta text-content-muted">
            <li>
              <Link
                to={{ pathname: "/", hash: "#Proyectos" }}
                className="inline-flex min-h-11 items-center text-content-soft hover:text-accent"
              >
                {t("caseStudy.projects")}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate text-content">
              {projectName}
            </li>
          </ol>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            to={{ pathname: "/", hash: "#Proyectos" }}
            className="hidden min-h-11 items-center rounded-full border border-line-strong px-4 text-small text-content transition-colors duration-150 ease-out hover:bg-raised sm:inline-flex"
          >
            {t("caseStudy.back")}
          </Link>
        </div>
      </div>
    </header>
  );
}
