// Stack del portafolio ("Con qué trabajo").
//
// CÓMO ACTUALIZAR (no hace falta tocar ningún componente):
// 1. Copia una línea de `skills` y cambia sus datos.
// 2. `level` es una clave de `levels` y `area` es una clave de `areas`.
// 3. La posición en el mapa se calcula sola a partir del área: no se coloca a mano.
//
// Campos de cada tecnología:
//   name   Nombre como quieres que se lea.
//   level  "produccion" | "soltura" | "aprendiendo"
//   area   "frontend" | "backend" | "datos" | "infra" | "ia"

export const stackIntro = {
  title: "Con qué trabajo",
  text: "Mi stack como un espacio de embeddings: lo que uso junto aparece cerca. Sin porcentajes, solo cuánto lo he usado de verdad.",
  mobileText:
    "Agrupado por nivel: lo que uso a diario arriba, lo que estoy aprendiendo abajo.",
};

// Orden = de más a menos experiencia. `ramp` es la rampa de caracteres ASCII
// que representa el nivel (igual que la esfera del hero).
export const levels = {
  produccion: {
    name: "En producción",
    hint: "Usado en trabajos reales",
    ramp: "@@@@",
  },
  soltura: {
    name: "Con soltura",
    hint: "Lo uso con confianza",
    ramp: "%%+:",
  },
  aprendiendo: {
    name: "Aprendiendo ahora",
    hint: "Estudiando y practicando",
    ramp: "+:..",
  },
};

export const areas = {
  frontend: { label: "Frontend" },
  backend: { label: "Backend" },
  datos: { label: "Datos" },
  infra: { label: "Infra y nube" },
  ia: { label: "IA" },
};

// DATOS DE EJEMPLO tomados del lienzo: revisa que cada nivel sea cierto.
export const skills = [
  { name: "React", level: "produccion", area: "frontend" },
  { name: "Tailwind", level: "produccion", area: "frontend" },
  { name: "Angular", level: "soltura", area: "frontend" },
  { name: "Next.js", level: "aprendiendo", area: "frontend" },
  { name: "Python", level: "produccion", area: "backend" },
  { name: "Django", level: "produccion", area: "backend" },
  { name: "DRF", level: "produccion", area: "backend" },
  { name: "REST APIs", level: "soltura", area: "backend" },
  { name: "Node", level: "aprendiendo", area: "backend" },
  { name: "Express", level: "aprendiendo", area: "backend" },
  { name: "Java", level: "aprendiendo", area: "backend" },
  { name: "PostgreSQL", level: "produccion", area: "datos" },
  { name: "Docker", level: "soltura", area: "infra" },
  { name: "Git", level: "soltura", area: "infra" },
  { name: "AWS", level: "aprendiendo", area: "infra" },
  { name: "IA y LLMs", level: "aprendiendo", area: "ia" },
];
