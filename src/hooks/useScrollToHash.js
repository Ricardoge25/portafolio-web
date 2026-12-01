import { useEffect } from "react";
import { useLocation } from "react-router";
import { scrollOffset } from "../data/site";

// Al llegar a una ruta con #ancla (por ejemplo "/#Proyectos" desde el caso de
// estudio) desplaza la página hasta esa sección, con el mismo margen que
// la navegación fija. Sin ancla, sube al inicio.
export function useScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY + scrollOffset;
      window.scrollTo({ top });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
}
