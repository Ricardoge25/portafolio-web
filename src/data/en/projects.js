// Traducción al inglés de src/data/projects.js.
// Va por `slug`: solo los textos (name, status, summary, description).
// Un proyecto sin traducción aquí se muestra en español.

export const projectTypesEn = {
  produccion: { label: "in production", status: "In production" },
  personal: { label: "personal", status: "Personal project" },
  curso: { label: "course", status: "Course project" },
};

export const projectsEn = {
  "proyecto-produccion": {
    name: "[Production project]",
    status: "In production, I use it daily",
    summary: "[One line: what it solves]",
    description:
      "[What problem it solves, for whom and what technical decision you made. Two or three lines.]",
  },
  "proyecto-2": {
    name: "[Project 2]",
    summary: "[One line: what it solves]",
    description:
      "[What problem it solves, for whom and what technical decision you made. Two or three lines.]",
  },
  "proyecto-3": {
    name: "[Project 3]",
    summary: "[One line: what it solves]",
    description:
      "[What problem it solves, for whom and what technical decision you made. Two or three lines.]",
  },
  "proyecto-4": {
    name: "[Project 4]",
    summary: "[One line: what it solves]",
    description:
      "[What problem it solves, for whom and what technical decision you made. Two or three lines.]",
  },
};
