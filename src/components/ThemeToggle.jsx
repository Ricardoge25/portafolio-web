import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTranslation } from "react-i18next";

// Botón de cambio de tema. Lo usan la navegación de la página principal
// y la del caso de estudio.
export default function ThemeToggle() {
  const { t } = useTranslation();
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const handleToggle = () => {
    const next = !darkMode;
    const root = document.documentElement;

    root.classList.toggle("dark", next);
    root.classList.toggle("light", !next);
    setDarkMode(next);

    // Solo se guarda cuando el usuario elige: sin elección se sigue al sistema
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* localStorage no disponible: el cambio vale solo para esta visita */
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={darkMode ? t("header.toLight") : t("header.toDark")}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-content transition-colors duration-150 ease-out hover:bg-raised"
    >
      {darkMode ? (
        <FiSun aria-hidden="true" className="text-lg" />
      ) : (
        <FiMoon aria-hidden="true" className="text-lg" />
      )}
    </button>
  );
}
