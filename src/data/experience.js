// Experiencia del portafolio ("registro de entrenamiento").
//
// CÓMO ACTUALIZAR (no hace falta tocar ningún componente):
// 1. Copia una época de `epochs` y cambia sus datos.
// 2. El ORDEN del arreglo es cronológico: la primera es la más antigua y
//    la última, la más reciente. El número ("Época 3") sale de la posición.
// 3. Los corchetes marcan lo que falta reemplazar con tus datos reales.
//
// Campos de cada época:
//   id       Identificador único en minúsculas y con guiones.
//   when     Fechas como quieres que se lean ("2022 – 2024", "ahora").
//   role     Cargo.
//   org      Organización.
//   learn    Qué te dejó esta época (2 o 3 líneas).
//   stack    Lista de tecnologías.
//   log      Líneas del registro: { kind, text }. `kind` es una clave de `logMarks`.
//   current  true en UNA sola época: la actual (se ve punteada y "entrenando").

export const experienceIntro = {
  title: "Experiencia",
  text: "Mi registro de entrenamiento: cada época sumó algo al modelo.",
  summary: "[2 años laborales, 3 construyendo]",
  learnTitle: "Lo que me dejó esta época",
};

// Símbolo de cada tipo de línea del registro. `label` lo leen los lectores
// de pantalla, porque el símbolo solo es decoración.
export const logMarks = {
  done: { symbol: "✓", label: "Hecho", tone: "text-level-proficient" },
  gain: { symbol: "+", label: "Logro", tone: "text-accent" },
  doing: { symbol: "…", label: "En curso", tone: "text-accent" },
};

// DATOS DE EJEMPLO: las épocas 1 a 3 llevan corchetes; la 4 es la actual.
export const epochs = [
  {
    id: "formacion",
    when: "[Años]",
    role: "[Formación]",
    org: "[Institución]",
    learn: "[Qué estudiaste y qué base te dio.]",
    stack: ["Python", "Git"],
    log: [
      { kind: "done", text: "[Título o programa]" },
      { kind: "gain", text: "[Proyecto académico destacado]" },
      { kind: "gain", text: "[Curso o certificación]" },
    ],
  },
  {
    id: "telecom",
    when: "[Año – año]",
    role: "[Cargo]",
    org: "[Empresa de telecomunicaciones]",
    learn: "[Qué aprendiste trabajando en un entorno grande.]",
    stack: ["Python", "Django", "PostgreSQL"],
    log: [
      { kind: "done", text: "[Responsabilidad principal]" },
      { kind: "gain", text: "[Logro concreto, con un resultado]" },
      { kind: "gain", text: "[Otro logro o mejora]" },
    ],
  },
  {
    id: "agencia",
    when: "[Año – hoy]",
    role: "[Cargo]",
    org: "[Agencia de desarrollo]",
    learn: "[Qué aprendiste entregando proyectos para clientes.]",
    stack: ["Django", "React", "Tailwind", "Docker"],
    log: [
      { kind: "done", text: "[Responsabilidad principal]" },
      { kind: "gain", text: "[Logro concreto, con un resultado]" },
      { kind: "gain", text: "[Implementación o cliente relevante]" },
    ],
  },
  {
    id: "ai-engineering",
    when: "ahora",
    role: "AI Engineering",
    org: "Aprendizaje en curso",
    learn:
      "Llevar lo que ya sé construir hacia productos con IA, sobre una base sólida de nube e infraestructura.",
    stack: ["AWS", "Node", "Next.js", "IA y LLMs"],
    log: [
      { kind: "doing", text: "AWS Cloud Practitioner, en preparación" },
      { kind: "doing", text: "Node, Express y Next.js" },
      { kind: "doing", text: "Integración de LLMs en mis proyectos" },
    ],
    current: true,
  },
];
