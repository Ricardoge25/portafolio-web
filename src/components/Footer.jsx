import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrapper flex flex-col gap-3 py-6 text-small text-content-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-meta">
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>Hecho con React y Tailwind. Desplegado en Netlify.</span>
        <a
          href="#"
          className="inline-flex min-h-11 items-center text-content-soft transition-colors duration-150 ease-out hover:text-accent"
        >
          Volver arriba
        </a>
      </div>
    </footer>
  );
}
