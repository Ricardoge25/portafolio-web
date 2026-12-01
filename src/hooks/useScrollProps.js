import { scrollOffset } from "../data/site";
import { useMediaQuery } from "./useMediaQuery";

// Propiedades de desplazamiento para los <Link> de react-scroll.
// Con prefers-reduced-motion el salto es inmediato: sin animación de scroll.
export function useScrollProps() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return {
    smooth: !reducedMotion,
    duration: reducedMotion ? 0 : 600,
    offset: scrollOffset,
  };
}
