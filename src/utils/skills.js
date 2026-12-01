// Reglas del Stack. Son funciones puras: reciben datos y devuelven un
// resultado, sin React y sin modificar lo que reciben.

// Centro de cada área en el mapa, en % del ancho y del alto.
// Las áreas que suelen usarse juntas quedan cerca.
const AREA_CENTERS = {
  frontend: { x: 19, y: 26 },
  backend: { x: 46, y: 58 },
  infra: { x: 75, y: 18 },
  datos: { x: 77, y: 60 },
  ia: { x: 25, y: 84 },
};
const FALLBACK_CENTER = { x: 50, y: 50 };

// Ángulo áureo: reparte los puntos alrededor del centro sin que se alineen
const GOLDEN_ANGLE = 2.399963;
const STEP_X = 7; // separación horizontal (% del ancho)
const STEP_Y = 9; // separación vertical (% del alto)

// Los puntos no se pegan a los bordes: dejan sitio a su etiqueta
const LIMITS = { minX: 5, maxX: 78, minY: 9, maxY: 92 };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const round = (value) => Math.round(value * 10) / 10;

// Agrupa por nivel respetando el orden de `levels`.
// Devuelve [{ key, level, items }] con todos los niveles, aunque estén vacíos.
export function groupSkillsByLevel(skills, levels) {
  return Object.entries(levels).map(([key, level]) => ({
    key,
    level,
    items: skills.filter((skill) => skill.level === key),
  }));
}

// Cuántas tecnologías hay por nivel: { all, produccion, soltura, ... }
export function countByLevel(skills, levels) {
  const counts = { all: skills.length };
  Object.keys(levels).forEach((key) => {
    counts[key] = skills.filter((skill) => skill.level === key).length;
  });
  return counts;
}

// Tamaño estimado de una etiqueta, en % del mapa. Es una estimación
// conservadora (el mapa más estrecho, a 1024 px, es el caso más justo).
const CHAR_W = 1.5; // % del ancho por carácter
const DOT_W = 5; // punto + hueco
const LABEL_H = 7; // % del alto
const GAP = 1; // aire mínimo entre etiquetas

function labelBox(point, isAreaLabel = false) {
  const w = point.name.length * CHAR_W + (isAreaLabel ? 0 : DOT_W);
  // Los puntos crecen hacia la derecha desde x; el nombre del área se centra
  const left = isAreaLabel ? point.x - w / 2 : point.x;
  return { left, right: left + w, top: point.y - LABEL_H / 2, bottom: point.y + LABEL_H / 2 };
}

// Separa las etiquetas que se pisan, empujándolas por el eje en el que menos
// se solapan. Los nombres de las áreas no se mueven. Determinista: mismas
// posiciones de entrada, mismas de salida.
function separate(points, fixedLabels) {
  const result = points.map((point) => ({ ...point }));

  for (let pass = 0; pass < 120; pass++) {
    let moved = false;

    for (let i = 0; i < result.length; i++) {
      const a = labelBox(result[i]);

      // Contra los nombres de área (fijos): se mueve solo el punto
      for (const fixed of fixedLabels) {
        const b = labelBox(fixed, true);
        const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left) + GAP;
        const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) + GAP;
        if (overlapX > 0 && overlapY > 0) {
          if (overlapY < overlapX) {
            result[i].y += result[i].y >= fixed.y ? overlapY : -overlapY;
          } else {
            result[i].x += result[i].x >= fixed.x ? overlapX : -overlapX;
          }
          moved = true;
        }
      }

      // Contra los demás puntos: se reparten el empuje
      for (let j = i + 1; j < result.length; j++) {
        const A = labelBox(result[i]);
        const B = labelBox(result[j]);
        const overlapX = Math.min(A.right, B.right) - Math.max(A.left, B.left) + GAP;
        const overlapY = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) + GAP;
        if (overlapX > 0 && overlapY > 0) {
          if (overlapY < overlapX) {
            const push = overlapY / 2;
            const dir = result[i].y <= result[j].y ? -1 : 1;
            result[i].y += dir * push;
            result[j].y -= dir * push;
          } else {
            const push = overlapX / 2;
            const dir = result[i].x <= result[j].x ? -1 : 1;
            result[i].x += dir * push;
            result[j].x -= dir * push;
          }
          moved = true;
        }
      }
    }

    // Que no se salgan del mapa
    result.forEach((point) => {
      const width = point.name.length * CHAR_W + DOT_W;
      point.x = clamp(point.x, LIMITS.minX, 100 - width - 1);
      point.y = clamp(point.y, LIMITS.minY, LIMITS.maxY);
    });

    if (!moved) break;
  }

  return result.map((point) => ({ ...point, x: round(point.x), y: round(point.y) }));
}

// Posición de cada tecnología en el mapa. Los puntos de un área se reparten en
// espiral alrededor de su centro (el nombre del área va en el centro), con los
// de más nivel más cerca, y después se separan las etiquetas que se pisan.
// Misma entrada, misma salida: no hay azar.
export function getMapPoints(skills, levels, areas) {
  const levelOrder = Object.keys(levels);
  const byArea = {};

  skills.forEach((skill) => {
    (byArea[skill.area] ??= []).push(skill);
  });

  const placed = Object.entries(byArea).flatMap(([area, items]) => {
    const center = AREA_CENTERS[area] ?? FALLBACK_CENTER;
    const sorted = [...items].sort(
      (a, b) => levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)
    );

    return sorted.map((skill, index) => {
      // index + 1: el centro lo ocupa el nombre del área
      const n = index + 1;
      const angle = n * GOLDEN_ANGLE;
      const radius = Math.sqrt(n);

      return {
        ...skill,
        x: round(
          clamp(center.x + STEP_X * radius * Math.cos(angle), LIMITS.minX, LIMITS.maxX)
        ),
        y: round(
          clamp(center.y + STEP_Y * radius * Math.sin(angle), LIMITS.minY, LIMITS.maxY)
        ),
      };
    });
  });

  const fixedLabels = getAreaLabels(skills, areas).map(({ label, x, y }) => ({
    name: label,
    x,
    y,
  }));
  return separate(placed, fixedLabels);
}

// Posición del nombre de cada área (su centro), para las áreas que se usan.
export function getAreaLabels(skills, areas) {
  const used = [...new Set(skills.map((skill) => skill.area))];
  return used.map((key) => ({
    key,
    label: areas[key]?.label ?? key,
    ...(AREA_CENTERS[key] ?? FALLBACK_CENTER),
  }));
}

// Revisa errores de captura. Devuelve una lista de mensajes (vacía = todo bien).
export function findSkillErrors(skills, levels, areas) {
  const errors = [];
  const seen = new Set();

  skills.forEach((skill, index) => {
    const id = skill.name || `posición ${index + 1}`;

    if (!skill.name) errors.push(`${id}: falta "name"`);
    if (!Object.hasOwn(levels, skill.level)) {
      errors.push(`${id}: el nivel "${skill.level}" no existe`);
    }
    if (!Object.hasOwn(areas, skill.area)) {
      errors.push(`${id}: el área "${skill.area}" no existe`);
    }
    if (seen.has(skill.name)) errors.push(`${id}: nombre repetido`);
    seen.add(skill.name);
  });

  return errors;
}
