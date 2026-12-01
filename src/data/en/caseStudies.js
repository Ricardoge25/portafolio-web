// Traducción al inglés de src/data/caseStudies.js, por `slug`.
// Los arreglos (decisions, results, shots, services) se fusionan por
// POSICIÓN: mantén el mismo orden y cantidad que en español.

export const caseStudiesEn = {
  "proyecto-produccion": {
    role: "[Design, backend and deployment]",
    duration: "[N months, in use since year]",
    problem: {
      text: "[What real situation existed before the project, who it affected and why existing solutions did not work.]",
      constraints:
        "[Constraints you worked with: time, budget, team, available infrastructure. Constraints explain your decisions.]",
    },
    architecture: {
      host: "docker, [hosting]",
      client: {
        kind: "client",
        name: "React + Tailwind",
        why: "[Why this frontend: what the interface needed and what React gave you.]",
        alt: "[Another option you evaluated]",
      },
      api: {
        name: "Django + DRF",
        why: "[Why this backend: authentication, admin, ORM, development speed.]",
        alt: "[Another option you evaluated]",
      },
      services: [
        {
          kind: "data",
          name: "PostgreSQL",
          why: "[Why this database: relations, integrity, queries.]",
          alt: "[Another option you evaluated]",
        },
        {
          kind: "service",
          name: "[External service]",
          why: "[Which external service it uses (email, payments, storage) and why.]",
          alt: "[Another option you evaluated]",
        },
      ],
    },
    decisions: [
      {
        title: "[Decision 1: for example, splitting frontend and API]",
        why: "[What problem it solved and what you gained.]",
        cost: "[What you gave up in return.]",
      },
      {
        title: "[Decision 2: for example, containers with Docker]",
        why: "[What problem it solved and what you gained.]",
        cost: "[What you gave up in return.]",
      },
      {
        title: "[Decision 3: for example, how you deploy]",
        why: "[What problem it solved and what you gained.]",
        cost: "[What you gave up in return.]",
      },
    ],
    results: [
      { value: "[real figure]", label: "[For example: time saved each day]" },
      { value: "[real figure]", label: "[For example: users or records]" },
      { value: "[real figure]", label: "[For example: availability]" },
    ],
    shots: [
      { alt: "[Describe the screenshot]", caption: "[Secondary screenshot: a key flow]" },
      { alt: "[Describe the screenshot]", caption: "[Mobile screenshot, if it applies]" },
    ],
    learned: {
      different:
        "[A decision you would change today and why. Admitting it shows judgment.]",
      next: "[What comes next: for example, integrating an AI model for X.]",
    },
  },
};
