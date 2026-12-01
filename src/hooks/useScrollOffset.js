import { scrollOffsets } from "../data/site";
import { useMediaQuery } from "./useMediaQuery";

// Desplazamiento que compensa la barra fija. La barra es más alta desde lg
// (64rem), así que el valor cambia con el tamaño de pantalla.
export function useScrollOffset() {
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  return isDesktop ? scrollOffsets.desktop : scrollOffsets.compact;
}
