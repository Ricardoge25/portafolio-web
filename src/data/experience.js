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
    when: "2019 – 2026",
    role: "Ingeniería Informática",
    org: "Politécnico Colombiano Jaime Isaza Cadavid",
    learn: "La carrera me dio la base para entender cómo funciona el software por dentro: de la lógica y los algoritmos al diseño de bases de datos, las redes y los sistemas distribuidos. También aprendí a tratar un proyecto como un ciclo completo, con requisitos, diseño, pruebas y entregas iterativas con Scrum y Kanban, y lo apliqué con un cliente real en mi proyecto de grado para Comware S.A.",
    stack: ["Python", "Java", "SQL", "AWS", "MongoDB", "Git", "Scrum"],
    log: [
      { kind: "done", text: "Ingeniero Informático, 2026" },
      { kind: "gain", text: "Lógica de programación, algoritmos y estructuras de datos" },
      { kind: "gain", text: "Programación orientada a objetos con Java y Python" },
      { kind: "gain", text: "Modelado y diseño de bases de datos relacionales con SQL" },
      { kind: "gain", text: "Bases de datos NoSQL con MongoDB" },
      { kind: "gain", text: "Ingeniería de software: levantamiento de requerimientos, UML y patrones de diseño" },
      { kind: "gain", text: "Pruebas de software: unitarias, de integración y casos de prueba" },
      { kind: "gain", text: "Ciclo de vida de proyectos con Scrum y Kanban" },
      { kind: "gain", text: "Redes, sistemas operativos y sistemas distribuidos" },
    ],
  },
  {
    id: "comware",
    when: "[06/2024] - [09/2025]",
    role: "Técnico de soporte de nivel 1",
    org: "Comware S.A.",
    learn: "Aprendí cómo se vive un incidente del lado del cliente: diagnosticar con método, comunicar con claridad y resolver con presión de tiempo. Con IntraNote recorrí por primera vez el ciclo de vida completo de un sistema, de la planeación y el desarrollo hasta llevarlo a producción, resolviendo un problema que conocía de primera mano.",
    stack: ["Redes TCP/IP", "Equipos de telecomunicaciones", "Python", "Django", "HTML", "Bootstrap", "PostgreSQL", "Render"],
    log: [
      { kind: "done", text: "Soporte de nivel 1 para clientes empresariales del ISP Tigo" },
      { kind: "gain", text: "Diagnóstico y solución de fallas de red y de equipos de telecomunicaciones" },
      { kind: "gain", text: "Gestión de incidentes por tickets, con escalamiento a nivel 2 y seguimiento hasta el cierre" },
      { kind: "gain", text: "Atención directa a clientes: explicar y solucionar fallas técnicas en lenguaje claro" },
      { kind: "gain", text: "Desarrollé IntraNote para centralizar incidentes y notas operativas, de la planeación a producción" },
    ]
  },
  {
    id: "projectcero",
    when: "[10/2025] – [10/2026]",
    role: "Desarrollador Python - Odoo",
    org: "ProjectCero, agencia de desarrollo e implementación",
    learn: "Ser el único desarrollador me obligó a responder por todo: entender lo que pedía el cliente, proponer la solución, construirla y sostenerla. Las migraciones entre versiones de Odoo me enseñaron a planear con cuidado los cambios sobre datos reales, y la integración con Salesforce, a diseñar cómo se comunican dos sistemas que no fueron hechos para entenderse.",
    stack: ["Python", "Odoo", "SQL", "PostgreSQL", "XML", "APIs REST", "JavaScript", "Salesforce"],
    log: [
      { kind: "done", text: "Único desarrollador de la agencia, a cargo de las soluciones técnicas para clientes" },
      { kind: "gain", text: "Migraciones de bases de datos entre versiones de Odoo (v12 a v19)" },
      { kind: "gain", text: "Módulo personalizado de Odoo que recibe datos de Salesforce vía API para un cliente internacional" },
      { kind: "gain", text: "Automatizaciones en Odoo para procesos de negocio de los clientes" },
      { kind: "gain", text: "Levantamiento de requisitos y propuesta de soluciones directamente con los clientes" },
    ],
  },
  {
    id: "ai-engineering",
    when: "2026 – hoy",
    role: "AI Engineering",
    org: "Aprendizaje en curso",
    learn:
      "Estoy llevando mi base full stack hacia la IA y la nube, con el mismo método de siempre: aprender cada tecnología construyendo algo real, con pruebas, CI y decisiones documentadas. Mi objetivo es diseñar aplicaciones que integren modelos de lenguaje de forma útil y medible, y desplegarlas con buenas prácticas de infraestructura.",
    stack: ["Java", "Spring Boot", "Angular", "Docker", "GitHub Actions", "AWS"],
    log: [
      { kind: "done", text: "Habit Tracker v0.3.1 en producción: 233 pruebas automatizadas y CI en dos repos" },
      { kind: "gain", text: "Construyendo CareerPilot: copiloto de búsqueda de empleo con IA (Spring Boot, Spring AI y Angular)" },
      { kind: "gain", text: "Próximo hito de CareerPilot: embeddings con pgvector y match semántico explicado contra el CV" },
      { kind: "gain", text: "Preparando la certificación AWS Cloud Practitioner" },
      { kind: "gain", text: "Ampliando mi stack: Java y Spring Boot, Angular con TypeScript, Node.js y Next.js" },
      { kind: "gain", text: "Decisiones de arquitectura documentadas en ADR y desarrollo asistido por IA con contexto versionado" },
    ],
    current: true,
  },
];
