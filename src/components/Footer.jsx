import { useContent } from "../i18n/useContent";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const { site } = useContent();

  return (
    <footer className="border-t border-line">
      <div className="wrapper flex flex-col gap-3 py-6 text-small text-content-muted sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-meta">
          {site.name}, {new Date().getFullYear()}
        </span>
        <span>{t("footer.built")}</span>
        <a
          href="#"
          className="inline-flex min-h-11 items-center text-content-soft transition-colors duration-150 ease-out hover:text-accent"
        >
          {t("footer.backToTop")}
        </a>
      </div>
    </footer>
  );
}
