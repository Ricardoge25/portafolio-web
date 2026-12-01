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
  "proyecto-produccion": {
    role: "[Diseño, backend y despliegue]",
    duration: "[N meses, en uso desde año]",
    image: null,
    problem: {
      text: "[Qué situación real existía antes del proyecto, a quién afectaba y por qué las soluciones existentes no servían.]",
      constraints:
        "[Restricciones con las que trabajaste: tiempo, presupuesto, equipo, infraestructura disponible. Las restricciones explican tus decisiones.]",
    },
    architecture: {
      host: "docker, [hosting]",
      client: {
        id: "cliente",
        kind: "cliente",
        name: "React + Tailwind",
        why: "[Por qué este frontend: qué necesitaba la interfaz y qué te dio React.]",
        alt: "[Otra opción que evaluaste]",
      },
      api: {
        id: "api",
        kind: "api",
        name: "Django + DRF",
        why: "[Por qué este backend: autenticación, admin, ORM, velocidad de desarrollo.]",
        alt: "[Otra opción que evaluaste]",
      },
      services: [
        {
          id: "datos",
          kind: "datos",
          name: "PostgreSQL",
          why: "[Por qué esta base de datos: relaciones, integridad, consultas.]",
          alt: "[Otra opción que evaluaste]",
        },
        {
          id: "servicio",
          kind: "servicio",
          name: "[Servicio externo]",
          why: "[Qué servicio externo usa (correo, pagos, almacenamiento) y por qué.]",
          alt: "[Otra opción que evaluaste]",
        },
      ],
    },
    decisions: [
      {
        title: "[Decisión 1: por ejemplo, separar frontend y API]",
        why: "[Qué problema resolvía y qué ganaste.]",
        cost: "[Qué sacrificaste a cambio.]",
      },
      {
        title: "[Decisión 2: por ejemplo, contenedores con Docker]",
        why: "[Qué problema resolvía y qué ganaste.]",
        cost: "[Qué sacrificaste a cambio.]",
      },
      {
        title: "[Decisión 3: por ejemplo, cómo despliegas]",
        why: "[Qué problema resolvía y qué ganaste.]",
        cost: "[Qué sacrificaste a cambio.]",
      },
    ],
    results: [
      { value: "[dato real]", label: "[Por ejemplo: tiempo que ahorra cada día]" },
      { value: "[dato real]", label: "[Por ejemplo: usuarios o registros]" },
      { value: "[dato real]", label: "[Por ejemplo: disponibilidad]" },
    ],
    shots: [
      { src: null, alt: "[Describe la captura]", caption: "[Captura secundaria: un flujo clave]" },
      { src: null, alt: "[Describe la captura]", caption: "[Captura en móvil, si aplica]" },
    ],
    learned: {
      different:
        "[Una decisión que hoy cambiarías y por qué. Reconocerlo demuestra criterio.]",
      next: "[Qué viene: por ejemplo, integrar un modelo de IA para X.]",
      progress: 6,
    },
  },
};
