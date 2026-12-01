import { useEffect } from "react";
import { useLocation } from "react-router";
import { useScrollOffset } from "./useScrollOffset";

// Al llegar a una ruta con #ancla (por ejemplo "/#Proyectos" desde el caso de
// estudio) desplaza la página hasta esa sección, con el mismo margen que
// la navegación fija. Sin ancla, sube al inicio.
export function useScrollToHash() {
  const { pathname, hash } = useLocation();
  const offset = useScrollOffset();

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top });
    } else {
      window.scrollTo({ top: 0 });
    }
    // `offset` no va en las dependencias a propósito: girar el móvil no debe
    // volver a desplazar la página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);
}
