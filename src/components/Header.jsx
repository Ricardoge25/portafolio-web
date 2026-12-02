import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi";
import { useContent } from "../i18n/useContent";
import { useScrollProps } from "../hooks/useScrollProps";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useTranslation } from "react-i18next";

// Clases compartidas por los enlaces de la navegaci´n
const linkClass = 
  "inline-flex min-h-11 cursor-pointer items-center text-small font-medium text-content transition-colors duration-150 ease-out hover:text-accent";

export default function Header() {
  const scrollProps = useScrollProps();
  const { t } = useTranslation();
  const { site, navItems } = useContent();
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape cierra el menú móvil
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      <div className="wrapper flex h-16 items-center justify-between lg:h-18">
        {/* LOGO */}
        <a
          href="#"
          className="inline-flex min-h-11 items-center font-mono text-body font-bold text-content"
        >
          {site.handle}
        </a>

        <div className="flex items-center gap-2 lg:gap-8">
          {/* NAVEGACIÓN DE ESCRITORIO */}
          <nav aria-label={t("header.nav")} className="hidden items-center gap-8 lg:flex">
            {navItems.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                href={`#${to}`}
                {...scrollProps}
                className={linkClass}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* IDIOMA Y TEMA */}
          <LanguageToggle />
          <ThemeToggle />

          {/* DESCARGAR CV (escritorio; en móvil va en el hero) */}
          <a
            href={site.cvHref}
            download
            className="hidden min-h-11 items-center rounded-full bg-linear-to-r from-gradient-start to-gradient-end px-5 text-small font-semibold text-on-gradient lg:inline-flex"
          >
            {t("header.downloadCv")}
          </a>

          {/* BOTÓN DEL MENÚ MÓVIL */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-content lg:hidden"
          >
            {menuOpen ? (
              <FiX aria-hidden="true" className="text-lg" />
            ) : (
              <FiMenu aria-hidden="true" className="text-lg" />
            )}
          </button>
        </div>
      </div>

      {/* MENÚ MÓVIL */}
      {menuOpen && (
        <nav
          id="menu-movil"
          aria-label={t("header.navMobile")}
          className="absolute inset-x-0 top-full border-y border-line bg-page lg:hidden"
        >
          <ul className="wrapper flex flex-col py-2">
            {navItems.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  href={`#${to}`}
                  {...scrollProps}
                  className={`${linkClass} w-full`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}