// Casos de estudio: uno por proyecto, con la misma clave que su `slug`
// en src/data/projects.js (y `hasCaseStudy: true` allí).
//
// CÓMO AÑADIR UNO (no hace falta tocar ningún componente):
// 1. Copia el objeto de ejemplo y cambia la clave por el slug del proyecto.
// 2. En projects.js pon `hasCaseStudy: true` en ese proyecto.
// 3. Capturas: public/projects/<slug>-caso.webp (2400×1500) y las dos
//    secundarias en public/projects/<slug>-1.webp y <slug>-2.webp.
//    Sin captura todavía: image: null.
//
// Campos:
//   role, duration   Metadatos de la cabecera.
//   image            Captura principal (2400×1500) o null.
//   problem          { text, constraints }: qué existía antes y con qué restricciones.
//   architecture     { host, client, api, services }. Cada componente es
//                    { id, kind, name, why, alt }. `id` único dentro del caso;
//                    `alt` es la alternativa que descartaste.
//   decisions        Lista de { title, why, cost }.
//   results          Lista de { value, label }. Solo cifras reales y verificables;
//                    si no hay cifra, una frase concreta en `value`.
//   shots            Capturas secundarias: { src, alt, caption } (src puede ser null).
//   learned          { different, next, progress } (progress: de 0 a 12 "bloques").

// DATOS DE EJEMPLO: los corchetes marcan lo que falta reemplazar.
export const caseStudies = {
  "habit-tracker": {
    role: "Proyecto individual: producto, backend, frontend, CI y despliegue",
    duration: "14 meses de desarrollo, en uso desde [09/2026]",
    image: "/projects/habit-tracker-home.webp",
    problem: {
      text: "Quería sostener hábitos que no son diarios, como entrenar tres veces por semana, y las apps que probé solo medían rachas diarias: un día fallado borraba semanas de progreso. Construí una herramienta propia que entiende metas semanales y mensuales, tolera un fallo aislado y premia la constancia con XP y niveles.",
      constraints:
        "Un solo desarrollador, presupuesto cero y planes gratuitos: Render no ejecuta migraciones al desplegar, así que las aplico a mano en Supabase antes de cada merge. Además, todas las fechas se calculan en la zona horaria de Bogotá.",
    },
    architecture: {
      host: "Docker · Render, Netlify y Supabase",
      client: {
        id: "cliente",
        kind: "cliente",
        name: "React + Tailwind",
        why: "La interfaz cambia con cada acción (marcar, sumar progreso, subir de nivel) y debe funcionar primero en el móvil. Una SPA en React consume la misma API que podría usar una futura app nativa.",
        alt: "Plantillas de Django renderizadas en el servidor  ",
      },
      api: {
        id: "api",
        kind: "api",
        name: "Django + DRF",
        why: "El ORM y las restricciones del modelo protegen las reglas de negocio, el admin sirve para revisar datos y SimpleJWT resuelve la autenticación con revocación de tokens. Además, es el stack que mejor domino.",
        alt: "FastAPI",
      },
      services: [
        {
          id: "datos",
          kind: "datos",
          name: "PostgreSQL",
          why: "Las reglas viven en la base de datos: restricciones únicas parciales (un solo progreso global por usuario), límites de meta por frecuencia y bloqueos de fila para que marcar un hábito sea atómico.",
          alt: "SQLite",
        },
        {
          id: "ci",
          kind: "servicio",
          name: "GitHub Actions",
          why: "Cada PR ejecuta las pruebas contra PostgreSQL 15 y comprueba que no falten migraciones. Las ramas protegidas impiden mergear con el CI en rojo.",
          alt: "Probar solo en local antes de cada despliegue",
        },
      ],
    },
    decisions: [
      {
        title: "Separar la API y el frontend",
        why: "Se despliegan y versionan por separado, y la API queda lista para una app móvil sin reescribir el backend.",
        cost: "Configurar CORS y JWT, mantener dos pipelines y respetar un orden de despliegue: primero el backend, luego el frontend.",
      },
      {
        title: "El servidor calcula XP, rachas y bonus",
        why: "Hay una sola fuente de verdad y el cliente no puede manipular su progreso. Cada registro guarda el XP que otorgó, así que al desmarcarlo se resta exactamente lo mismo.",
        cost: "El frontend vuelve a pedir los datos después de cada acción y el endpoint del día concentra más lógica.",
      },
      {
        title: "Cierre de sesión real con revocación de tokens",
        why: "Al salir, el refresh token queda revocado en el servidor, no solo borrado del navegador.",
        cost: "El access token ya emitido sigue siendo válido hasta 30 minutos, una limitación documentada con una prueba, y la tabla de tokens crece con cada inicio de sesión.",
      },
    ],
    results: [
      { value: "233", label: "pruebas automatizadas (170 en el backend y 63 en el frontend), ejecutadas en CI" },
      { value: "v0.3.1", label: "versión en producción, publicada por releases en los dos repos" },
      { value: "A diario", label: "la uso yo mismo desde [⚠️ mes y año]" },
    ],
    shots: [
      {
        src: null,
        alt: "Panel del día con los hábitos, la racha de cada uno y la tarjeta de nivel y XP",
        caption: "El panel del día: el servidor calcula periodo, racha y riesgo.",
      },
      {
        src: null,
        alt: "Vista móvil con el formulario de un hábito abierto como hoja inferior",
        caption: "Diseño mobile first: los formularios se abren como hoja inferior.",
      },
    ],
    learned: {
      different:
        "Pondría las reglas en la base de datos desde el primer día. Que en SQL NULL sea distinto de NULL me dejó progresos globales duplicados y emails vacíos que tuve que limpiar después. También guardaría el día de cada registro como fecha y no como fecha y hora.",
      next: "Rotar el refresh token coordinando las pestañas, ejecutar las migraciones automáticamente al desplegar y añadir recordatorios.", // ⚠️ ¿algo de IA?
      progress: 6, // ⚠️ ¿qué representa?
    },
  },
};
