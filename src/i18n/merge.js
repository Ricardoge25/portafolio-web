// Fusiona una traducción PARCIAL sobre el contenido base (español).
// Función pura: no modifica ninguno de los dos.
//
// - Objetos: se fusionan campo a campo. Lo que la traducción no menciona
//   (URLs, slugs, stack, niveles...) se queda como en el español.
// - Arreglos: se fusionan por POSICIÓN.
// - Cualquier otro valor: la traducción reemplaza al original.
//
// Si falta una traducción, se ve el texto en español en vez de un hueco.

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export function mergeTranslation(base, override) {
  if (override === undefined) return base;

  if (Array.isArray(base) && Array.isArray(override)) {
    return base.map((item, index) => mergeTranslation(item, override[index]));
  }

  if (isPlainObject(base) && isPlainObject(override)) {
    const merged = { ...base };
    Object.keys(override).forEach((key) => {
      merged[key] = mergeTranslation(base[key], override[key]);
    });
    return merged;
  }

  return override;
}

// Lista de elementos con una clave estable (slug, id): la traducción es un
// objeto { [clave]: camposTraducidos }. Así reordenar o añadir proyectos en
// el español no desalinea las traducciones.
export function mergeByKey(list, overrides, key) {
  return list.map((item) => mergeTranslation(item, overrides[item[key]]));
}
