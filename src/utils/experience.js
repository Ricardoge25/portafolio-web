// Reglas de la sección Experiencia. Son funciones puras: reciben datos y
// devuelven un resultado, sin React y sin modificar lo que reciben.

// Regla de cantidad del diseño: hasta 5 épocas en la línea horizontal.
// Si hay más, se muestran las más recientes.
const MAX_ON_TIMELINE = 5;

export function getVisibleEpochs(epochs) {
  return epochs.length > MAX_ON_TIMELINE
    ? epochs.slice(-MAX_ON_TIMELINE)
    : epochs;
}

// La época actual; si ninguna está marcada, la última (la más reciente).
export function getCurrentEpoch(epochs) {
  return epochs.find((epoch) => epoch.current) ?? epochs[epochs.length - 1];
}

// "Época 3": el número sale de la posición en la lista completa, así no
// cambia cuando solo se muestran las más recientes.
// `word` es la palabra del idioma activo ("Época", "Epoch").
// Ojo: `indexOf` compara por referencia; hay que pasar la lista y la época
// del mismo idioma.
export function getEpochLabel(epochs, epoch, word = "Época") {
  return `${word} ${epochs.indexOf(epoch) + 1}`;
}

// Barra de "entrenando": `step` bloques llenos de `width`. Ej. [▓▓░░░]
export function buildProgressBar(step, width = 14) {
  const filled = Math.max(0, Math.min(width, step));
  return `[${"▓".repeat(filled)}${"░".repeat(width - filled)}]`;
}

// Revisa errores de captura. Devuelve una lista de mensajes (vacía = todo bien).
export function findEpochErrors(epochs, marks) {
  const errors = [];
  const ids = new Set();
  const required = ["id", "when", "role", "org", "learn"];

  epochs.forEach((epoch, index) => {
    const id = epoch.id || `posición ${index + 1}`;

    required.forEach((field) => {
      if (!epoch[field]) errors.push(`${id}: falta "${field}"`);
    });
    if (!Array.isArray(epoch.stack) || epoch.stack.length === 0) {
      errors.push(`${id}: "stack" debe ser una lista con elementos`);
    }
    if (!Array.isArray(epoch.log) || epoch.log.length === 0) {
      errors.push(`${id}: "log" debe ser una lista con elementos`);
    } else {
      epoch.log.forEach((line) => {
        if (!Object.hasOwn(marks, line.kind)) {
          errors.push(`${id}: el tipo de línea "${line.kind}" no existe`);
        }
      });
    }
    if (ids.has(epoch.id)) errors.push(`${id}: id repetido`);
    ids.add(epoch.id);
  });

  if (epochs.filter((epoch) => epoch.current).length > 1) {
    errors.push("hay más de una época actual");
  }

  return errors;
}
