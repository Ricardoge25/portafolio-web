import { Link } from "react-router";
import { site } from "../data/site";
import ThemeToggle from "./ThemeToggle";

// Navegación de la página de caso de estudio: logo, migas y volver.
export default function CaseNav({ projectName }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur">
      <div className="wrapper flex h-16 items-center justify-between gap-4 lg:h-18">
        <Link to="/" className="font-mono text-body font-bold text-content">
          {site.handle}
        </Link>

        {/* Migas: solo desde sm; en móvil el nombre ya está en el título */}
        <nav aria-label="Migas de pan" className="hidden min-w-0 sm:block">
          <ol className="flex items-center gap-2 font-mono text-meta text-content-muted">
            <li>
              <Link
                to={{ pathname: "/", hash: "#Proyectos" }}
                className="inline-flex min-h-11 items-center text-content-soft hover:text-accent"
              >
                proyectos
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate text-content">
              {projectName}
            </li>
          </ol>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to={{ pathname: "/", hash: "#Proyectos" }}
            className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-small text-content transition-colors duration-150 ease-out hover:bg-raised"
          >
            Volver a proyectos
          </Link>
        </div>
      </div>
    </header>
  );
}
